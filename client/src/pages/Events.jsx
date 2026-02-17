import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Search, MapPin, Calendar, ArrowRight, Filter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getEvents } from '../services/api';

const MOCK_EVENTS = [
    {
        id: 1,
        title: "Arijit Singh Live Concert",
        date: "2024-03-15T19:00:00",
        location: "DY Patil Stadium, Mumbai",
        img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000&auto=format&fit=crop",
        price: 2500,
        category: "Music",
        seats: 45
    },
    {
        id: 2,
        title: "Sunburn Festival 2024",
        date: "2024-12-28T16:00:00",
        location: "Vagator Beach, Goa",
        img: "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=800&auto=format&fit=crop",
        price: 4999,
        category: "Festival",
        seats: 1200
    },
    {
        id: 3,
        title: "Zakir Khan - Tathastu Tour",
        date: "2024-04-05T20:00:00",
        location: "Siri Fort Auditorium, Delhi",
        img: "https://images.unsplash.com/photo-1585699324551-f6c309eedeca?q=80&w=800&auto=format&fit=crop",
        price: 999,
        category: "Comedy",
        seats: 12
    },
    {
        id: 4,
        title: "IPL Final Screening",
        date: "2024-05-26T18:30:00",
        location: "UB City, Bangalore",
        img: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?q=80&w=800&auto=format&fit=crop",
        price: 499,
        category: "Sports",
        seats: 80
    }
];

const Events = () => {
    const [searchTerm, setSearchTerm] = useState("");
    const [events, setEvents] = useState(MOCK_EVENTS);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchEvents = async () => {
            try {
                const data = await getEvents();
                if (data && data.length > 0) {
                    setEvents(data);
                } else {
                    // Fallback to mock data if API returns empty or fails silently
                    setEvents(MOCK_EVENTS);
                }
            } catch (err) {
                console.log("Using mock data due to API error");
                setEvents(MOCK_EVENTS);
            } finally {
                setLoading(false);
            }
        };

        fetchEvents();
    }, []);

    const filteredEvents = events.filter(event =>
        event.title?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location?.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-neutral-950 text-white pt-24 px-6 md:px-12 pb-12 selection:bg-purple-500/30">
            <div className="max-w-7xl mx-auto space-y-12">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row justify-between items-end gap-6 border-b border-white/10 pb-8">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-slate-400 bg-clip-text text-transparent">Explore Events</h1>
                        <p className="text-slate-400 mt-2">Find your next unforgettable experience.</p>
                    </div>

                    <div className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-full px-4 py-2 w-full md:w-96 focus-within:border-purple-500/50 transition-colors">
                        <Search className="text-slate-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search events, locations..."
                            className="bg-transparent border-none outline-none text-white w-full placeholder:text-slate-500"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                    {filteredEvents.map((event, index) => (
                        <motion.div
                            key={event.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            whileHover={{ y: -10 }}
                            className="group relative bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden hover:border-purple-500/30 transition-all shadow-lg hover:shadow-purple-500/10"
                        >
                            <div className="aspect-[4/3] overflow-hidden">
                                <img
                                    src={event.img || "https://images.unsplash.com/photo-1540575467063-178a50c2df87"}
                                    alt={event.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full text-xs font-medium border border-white/10">
                                    {event.category || "Event"}
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <h3 className="text-xl font-bold line-clamp-1 group-hover:text-purple-400 transition-colors">{event.title}</h3>
                                        <div className="flex items-center gap-2 text-slate-400 text-sm mt-1">
                                            <Calendar size={14} />
                                            <span>{new Date(event.date).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' })}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 text-slate-400 text-sm">
                                    <MapPin size={14} />
                                    <span className="line-clamp-1">{event.location}</span>
                                </div>

                                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                                    <div>
                                        <span className="block text-xs text-slate-500">Price</span>
                                        <span className="text-lg font-bold text-white">₹{event.price}</span>
                                    </div>
                                    <Link to={`/events/${event.id}`} className="bg-white text-black p-2 rounded-full hover:bg-purple-400 hover:text-white transition-colors">
                                        <ArrowRight size={20} />
                                    </Link>
                                </div>

                                {event.available_seats < 20 && (
                                    <div className="absolute top-4 left-4 bg-red-500/20 text-red-400 text-xs font-bold px-2 py-1 rounded border border-red-500/30 animate-pulse">
                                        Only {event.available_seats || event.seats} seats left!
                                    </div>
                                )}
                            </div>
                        </motion.div>
                    ))}
                </div>

                {filteredEvents.length === 0 && (
                    <div className="text-center py-20 text-slate-500">
                        <Filter size={48} className="mx-auto mb-4 opacity-20" />
                        <p className="text-xl">No events found matching your search.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Events;
