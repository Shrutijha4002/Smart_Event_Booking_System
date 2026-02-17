const db = require('../config/db');

// Create Booking
exports.createBooking = async (req, res) => {
    const { event_id, name, email, mobile, quantity } = req.body;

    try {
        const connection = await db.getConnection();
        await connection.beginTransaction();

        try {
            const [events] = await connection.query('SELECT available_seats, price FROM events WHERE id = ? FOR UPDATE', [event_id]);
            if (events.length === 0) {
                throw new Error('Event not found');
            }
            const event = events[0];

            if (event.available_seats < quantity) {
                throw new Error('Not enough seats available');
            }

            const total_amount = event.price * quantity;
            const [booking] = await connection.query(
                'INSERT INTO bookings (event_id, name, email, mobile, quantity, total_amount) VALUES (?, ?, ?, ?, ?, ?)',
                [event_id, name, email, mobile, quantity, total_amount]
            );

            await connection.query('UPDATE events SET available_seats = available_seats - ? WHERE id = ?', [quantity, event_id]);

            await connection.commit();
            res.status(201).json({ message: 'Booking confirmed', bookingId: booking.insertId });

        } catch (err) {
            await connection.rollback();
            res.status(400).json({ error: err.message });
        } finally {
            connection.release();
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};
