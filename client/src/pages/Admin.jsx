import { useState, useRef } from 'react';
import { Plus, Trash2, Edit, Calendar, MapPin, Search } from 'lucide-react';

const Admin = () => {
    const [events, setEvents] = useState([
        { id: 1, title: "Arijit Singh Live", date: "2024-03-15", location: "DY Patil, Mumbai", sold: 45, total: 120 },
        { id: 2, title: "Sunburn Festival", date: "2024-12-28", location: "Vagator, Goa", sold: 200, total: 500 },
        { id: 3, title: "Zakir Khan Tour", date: "2024-04-05", location: "Siri Fort, Delhi", sold: 12, total: 50 },
        { id: 4, title: "IPL Final Screening", date: "2024-05-26", location: "UB City, Bangalore", sold: 80, total: 100 },
        { id: 5, title: "Comic Con India", date: "2024-06-10", location: "KTPO, Bangalore", sold: 1500, total: 2000 },
        { id: 6, title: "Food Truck Fiesta", date: "2024-07-22", location: "Jawahar Circle, Jaipur", sold: 300, total: 400 },
        { id: 7, title: "Tech Startup Meet", date: "2024-08-15", location: "T-Hub, Hyderabad", sold: 45, total: 60 },
        { id: 8, title: "Diwali Grand Bash", date: "2024-11-12", location: "Gymkhana Club, Delhi", sold: 10, total: 250 },
    ]);

    const [searchTerm, setSearchTerm] = useState("");

    const filteredEvents = events.filter(event =>
        event.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.location.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const tableRef = useRef(null);

    const scrollToTable = () => {
        tableRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-white pt-24 px-6 pb-12 selection:bg-purple-500/30">
            <div className="max-w-7xl mx-auto space-y-8">
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
                        <p className="text-slate-400">Manage your events and bookings.</p>
                    </div>
                    <button className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-xl font-medium flex items-center gap-2 transition-all shadow-lg hover:shadow-purple-500/20 active:scale-95">
                        <Plus size={18} /> Create Event
                    </button>
                </div>

                {/* Stats Row */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-neutral-900 border border-white/5 p-6 rounded-2xl">
                        <span className="text-slate-500 text-sm font-medium">Total Revenue</span>
                        <div className="text-3xl font-bold mt-2">₹12,45,000</div>
                        <div className="text-green-400 text-sm mt-1">+12% from last month</div>
                    </div>
                    <div className="bg-neutral-900 border border-white/5 p-6 rounded-2xl">
                        <span className="text-slate-500 text-sm font-medium">Tickets Sold</span>
                        <div className="text-3xl font-bold mt-2">1,245</div>
                        <div className="text-green-400 text-sm mt-1">+5% from last month</div>
                    </div>
                    <div
                        onClick={scrollToTable}
                        className="bg-neutral-900 border border-white/5 p-6 rounded-2xl cursor-pointer hover:bg-neutral-800 transition-colors group relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <span className="text-slate-500 text-sm font-medium relative z-10">Active Events</span>
                        <div className="text-3xl font-bold mt-2 relative z-10">{events.length}</div>
                        <div className="text-slate-500 text-sm mt-1 relative z-10">2 drafts pending</div>
                    </div>
                </div>

                {/* Events Table */}
                <div ref={tableRef} className="bg-neutral-900 border border-white/5 rounded-2xl overflow-hidden">
                    <div className="p-6 border-b border-white/5 flex justify-between items-center">
                        <h2 className="text-xl font-bold">Upcoming Events</h2>
                        <div className="relative">
                            <Search className="absolute left-3 top-2.5 text-slate-500" size={16} />
                            <input
                                type="text"
                                placeholder="Search events..."
                                className="bg-black/30 border border-white/10 rounded-lg py-2 pl-10 pr-4 text-sm focus:border-purple-500 outline-none w-64 transition-colors"
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </div>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left border-collapse">
                            <thead>
                                <tr className="bg-white/5 text-slate-400 text-sm uppercase tracking-wider">
                                    <th className="p-4 font-medium">Event Name</th>
                                    <th className="p-4 font-medium">Date & Time</th>
                                    <th className="p-4 font-medium">Location</th>
                                    <th className="p-4 font-medium">Tickets Sold</th>
                                    <th className="p-4 font-medium text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredEvents.map((event) => (
                                    <tr key={event.id} className="hover:bg-white/5 transition-colors">
                                        <td className="p-4 font-medium text-white">{event.title}</td>
                                        <td className="p-4 text-slate-400 flex items-center gap-2">
                                            <Calendar size={14} /> {event.date}
                                        </td>
                                        <td className="p-4 text-slate-400">
                                            <div className="flex items-center gap-2">
                                                <MapPin size={14} /> {event.location}
                                            </div>
                                        </td>
                                        <td className="p-4">
                                            <div className="flex items-center gap-2">
                                                <div className="w-24 bg-white/10 rounded-full h-2 overflow-hidden">
                                                    <div
                                                        className="bg-purple-500 h-full rounded-full"
                                                        style={{ width: `${(event.sold / event.total) * 100}%` }}
                                                    ></div>
                                                </div>
                                                <span className="text-sm text-slate-400">{event.sold}/{event.total}</span>
                                            </div>
                                        </td>
                                        <td className="p-4 text-right space-x-2">
                                            <button className="p-2 text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 rounded-lg transition-colors">
                                                <Edit size={16} />
                                            </button>
                                            <button className="p-2 text-red-400 hover:text-red-300 bg-red-500/10 hover:bg-red-500/20 rounded-lg transition-colors">
                                                <Trash2 size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                                {filteredEvents.length === 0 && (
                                    <tr>
                                        <td colSpan="5" className="p-8 text-center text-slate-500">
                                            No events found matching "{searchTerm}"
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Admin;
