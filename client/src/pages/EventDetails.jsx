import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MapPin, Calendar, Users, ArrowLeft, CheckCircle } from 'lucide-react';

const EventDetails = () => {
    const { id } = useParams();

    // In a real app, fetch from API. Here we just mock it differently for demo.
    const event = {
        id: id,
        title: "Arijit Singh Live Concert",
        description: "Experience the magic of Arijit Singh live in Mumbai. A night filled with soulful melodies, romantic anthems, and an unforgettable atmosphere. Join thousands of fans at the iconic DY Patil Stadium for the musical event of the year.",
        date: "March 15, 2024",
        time: "7:00 PM - 10:00 PM",
        location: "DY Patil Stadium, Mumbai",
        img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000&auto=format&fit=crop",
        price: 2500,
        available: 45,
        organizer: "Live Nation India"
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-white pt-24 pb-20 px-6">
            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
                {/* Image Section */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="relative rounded-3xl overflow-hidden aspect-[4/5] lg:aspect-auto h-[600px] shadow-2xl"
                >
                    <img src={event.img} alt={event.title} className="w-full h-full object-cover" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    <Link to="/events" className="absolute top-6 left-6 p-3 bg-white/10 backdrop-blur-md rounded-full hover:bg-white/20 transition-colors">
                        <ArrowLeft size={24} />
                    </Link>
                </motion.div>

                {/* Content Section */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 }}
                    className="flex flex-col justify-center space-y-8"
                >
                    <div>
                        <span className="text-purple-400 text-sm font-bold tracking-wider uppercase mb-2 block">{event.organizer} Presents</span>
                        <h1 className="text-5xl md:text-6xl font-black leading-tight mb-4">{event.title}</h1>
                        <div className="flex flex-wrap gap-6 text-slate-400">
                            <span className="flex items-center gap-2"><Calendar size={18} className="text-purple-400" /> {event.date} at {event.time}</span>
                            <span className="flex items-center gap-2"><MapPin size={18} className="text-purple-400" /> {event.location}</span>
                        </div>
                    </div>

                    <div className="space-y-6 border-t border-white/10 pt-8">
                        <h3 className="text-2xl font-bold">About the Event</h3>
                        <p className="text-slate-400 leading-relaxed text-lg">
                            {event.description}
                        </p>
                    </div>

                    <div className="bg-neutral-900 border border-white/5 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl">
                        <div>
                            <span className="text-slate-500 text-sm block mb-1">Price per person</span>
                            <span className="text-4xl font-bold text-white">₹{event.price}</span>
                        </div>

                        <div className="flex flex-col gap-2 w-full md:w-auto">
                            <div className="flex items-center gap-2 text-green-400 text-sm font-medium">
                                <Users size={14} />
                                <span>{event.available} spots remaining</span>
                            </div>
                            <Link to={`/booking/${event.id}`} className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-purple-400 hover:text-white transition-all text-center">
                                Book Tickets Now
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default EventDetails;
