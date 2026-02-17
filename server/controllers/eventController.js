const db = require('../config/db');

// List Events
exports.getEvents = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM events');
        res.json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

// Get Event Details
exports.getEventById = async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM events WHERE id = ?', [req.params.id]);
        if (rows.length === 0) return res.status(404).json({ error: 'Event not found' });
        res.json(rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};

// Create Event
exports.createEvent = async (req, res) => {
    const { title, date, location, price, description, total_seats, img } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO events (title, date, location, price, description, total_seats, available_seats, img) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [title, date, location, price, description, total_seats, total_seats, img]
        );
        res.status(201).json({ id: result.insertId, ...req.body });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error' });
    }
};
