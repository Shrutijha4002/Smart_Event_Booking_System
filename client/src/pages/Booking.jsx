import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, XCircle, ArrowLeft, Ticket, Calendar, MapPin, User, Mail, Smartphone, Loader2, Users, Download, Share2 } from 'lucide-react';

const Booking = () => {
    const { id } = useParams();
    const [step, setStep] = useState(1); // 1: Form, 2: Success, 3: Failure
    const [isLoading, setIsLoading] = useState(false);
    const [seatsLeft, setSeatsLeft] = useState(24);
    const [downloading, setDownloading] = useState(false);
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        mobile: '',
        quantity: 1
    });

    // Simulate real-time seat updates
    useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.6 && seatsLeft > 5) {
                setSeatsLeft(prev => prev - 1);
            }
        }, 3000);
        return () => clearInterval(interval);
    }, [seatsLeft]);

    const event = {
        id: id,
        title: "Arijit Singh Live Concert",
        date: "March 15, 2024",
        time: "7:00 PM",
        location: "DY Patil Stadium, Mumbai",
        price: 2500,
        img: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?q=80&w=1000&auto=format&fit=crop"
    };

    const handleInputChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsLoading(true);

        // Simulate payment processing
        setTimeout(() => {
            setIsLoading(false);
            // 95% chance of success for better UX demo
            if (Math.random() > 0.05) {
                setStep(2);
            } else {
                setStep(3); // Failure state
            }
        }, 2000);
    };

    const handleDownload = () => {
        setDownloading(true);
        setTimeout(() => {
            setDownloading(false);
            alert("Ticket saved to your device!");
        }, 1500);
    };

    // Success View
    if (step === 2) {
        return (
            <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-center p-6 relative overflow-hidden">
                {/* Confetti Explosion */}
                <div className="absolute inset-0 pointer-events-none">
                    {[...Array(50)].map((_, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 1, scale: 0 }}
                            animate={{
                                opacity: 0,
                                scale: 1,
                                x: Math.random() * 500 - 250,
                                y: Math.random() * 500 - 250
                            }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className={`absolute left-1/2 top-1/2 w-3 h-3 rounded-full ${['bg-orange-500', 'bg-purple-500', 'bg-yellow-400', 'bg-pink-500'][Math.floor(Math.random() * 4)]}`}
                        />
                    ))}
                    {[...Array(20)].map((_, i) => (
                        <div key={i} className="absolute w-2 h-2 bg-gradient-to-r from-orange-400 to-yellow-500 rounded-full animate-bounce" style={{
                            left: `${Math.random() * 100}%`,
                            top: `${Math.random() * 100}%`,
                            animationDelay: `${Math.random()}s`,
                            animationDuration: `${2 + Math.random()}s`
                        }}></div>
                    ))}
                </div>

                <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: "spring", stiffness: 200, damping: 15 }}
                    className="w-24 h-24 bg-green-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-green-500/50 relative z-10"
                >
                    <CheckCircle className="text-white w-12 h-12" />
                </motion.div>

                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="text-4xl font-bold text-white mb-2 relative z-10"
                >
                    Booking Confirmed!
                </motion.h2>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    className="text-slate-400 mb-8 max-w-md relative z-10"
                >
                    See you at <span className="text-white font-semibold">{event.title}</span>.
                </motion.p>

                {/* Ticket Card */}
                <motion.div
                    initial={{ y: 100, opacity: 0, rotate: 5 }}
                    animate={{ y: 0, opacity: 1, rotate: -2 }}
                    transition={{ type: "spring", delay: 0.4 }}
                    className="bg-white text-black rounded-3xl w-full max-w-sm mb-8 relative shadow-2xl overflow-hidden hover:rotate-0 transition-transform duration-300 z-10"
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-orange-500 to-purple-600 p-6 text-white text-left relative overflow-hidden">
                        <div className="absolute top-0 right-[-20px] w-20 h-20 bg-white/10 rounded-full blur-xl"></div>
                        <h3 className="text-xl font-bold uppercase tracking-wider leading-tight mb-1">{event.title}</h3>
                        <p className="text-sm text-white/80">{event.date} • {event.time}</p>
                    </div>

                    {/* Details */}
                    <div className="p-6">
                        <div className="flex justify-between items-end mb-6">
                            <div className="text-left">
                                <span className="block text-xs uppercase text-gray-400 font-bold mb-1">Attendee</span>
                                <span className="font-bold text-lg">{formData.name}</span>
                            </div>
                            <div className="text-right">
                                <span className="block text-xs uppercase text-gray-400 font-bold mb-1">Tickets</span>
                                <span className="inline-block px-3 py-1 bg-gray-100 rounded-lg font-bold text-lg">x{formData.quantity}</span>
                            </div>
                        </div>

                        {/* Divider */}
                        <div className="relative border-t-2 border-dashed border-gray-200 my-6 -mx-6">
                            <div className="absolute -left-3 -top-3 w-6 h-6 bg-neutral-950 rounded-full"></div>
                            <div className="absolute -right-3 -top-3 w-6 h-6 bg-neutral-950 rounded-full"></div>
                        </div>

                        {/* QR Code */}
                        <div className="flex flex-col items-center justify-center gap-3">
                            <img
                                src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=Eventra-${id}-${formData.mobile}`}
                                alt="Ticket QR"
                                className="w-32 h-32 mix-blend-multiply opacity-90"
                            />
                            <p className="text-xs text-gray-400 uppercase tracking-widest">Scan at Entry</p>
                        </div>
                    </div>
                </motion.div>

                {/* Action Buttons */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col sm:flex-row gap-4 relative z-10"
                >
                    <button
                        onClick={handleDownload}
                        className="px-8 py-3 bg-white hover:bg-gray-100 text-black rounded-full font-bold flex items-center gap-2 transition-all active:scale-95 disabled:opacity-70"
                        disabled={downloading}
                    >
                        {downloading ? <Loader2 className="animate-spin w-5 h-5" /> : <Download className="w-5 h-5" />}
                        {downloading ? "Saving..." : "Download Ticket"}
                    </button>
                    <Link to="/" className="px-8 py-3 bg-white/10 hover:bg-white/20 text-white rounded-full font-medium transition-colors border border-white/10 flex items-center gap-2 justify-center">
                        <ArrowLeft className="w-5 h-5" /> Return Home
                    </Link>
                </motion.div>
            </div>
        );
    }

    // Failure View
    if (step === 3) {
        return (
            <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center text-center p-6">
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="w-24 h-24 bg-red-500 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-red-500/50"
                >
                    <XCircle className="text-white w-12 h-12" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">Payment Failed</h2>
                <p className="text-slate-400 mb-8 max-w-md">Something went wrong. Please try again.</p>
                <button onClick={() => setStep(1)} className="px-8 py-3 bg-white text-black rounded-full font-bold hover:scale-105 transition-transform">Try Again</button>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-950 text-white pt-24 pb-12 px-4 selection:bg-purple-500/30">
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Event Summary Column */}
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="lg:col-span-1 space-y-6"
                >
                    <Link to={`/events/${id}`} className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors mb-4">
                        <ArrowLeft size={16} /> Back to Event
                    </Link>

                    <div className="bg-neutral-900 border border-white/5 rounded-2xl p-6 sticky top-24">
                        <img src={event.img} alt={event.title} className="w-full h-48 object-cover rounded-xl mb-4" />
                        <h3 className="text-xl font-bold mb-2">{event.title}</h3>
                        <div className="space-y-3 text-sm text-slate-400 mb-6">
                            <div className="flex items-center gap-2"><Calendar size={14} /> {event.date}</div>
                            <div className="flex items-center gap-2"><MapPin size={14} /> {event.location}</div>
                        </div>

                        {/* Real-time Seat Indicator */}
                        <div className="bg-orange-500/10 border border-orange-500/20 p-3 rounded-xl mb-6 flex items-center gap-3 animate-pulse">
                            <Users size={18} className="text-orange-400" />
                            <span className="text-orange-200 text-sm font-medium">Hurry! Only {seatsLeft} seats left</span>
                        </div>

                        <div className="border-t border-white/5 pt-4 flex justify-between items-center text-lg font-bold text-white">
                            <span>Total</span>
                            <span>₹{event.price * formData.quantity}</span>
                        </div>
                    </div>
                </motion.div>

                {/* Booking Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="lg:col-span-2"
                >
                    <div className="bg-neutral-900 border border-white/5 rounded-2xl p-8 md:p-10 relative overflow-hidden">
                        {isLoading && (
                            <div className="absolute inset-0 bg-black/80 backdrop-blur-sm z-50 flex flex-col items-center justify-center p-6">
                                <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="mb-4"
                                >
                                    <Loader2 className="w-12 h-12 text-orange-500" />
                                </motion.div>
                                <motion.p
                                    animate={{ opacity: [0.5, 1, 0.5] }}
                                    transition={{ duration: 1.5, repeat: Infinity }}
                                    className="text-white font-medium"
                                >
                                    Connecting to secure gateway...
                                </motion.p>
                            </div>
                        )}

                        <h2 className="text-3xl font-bold mb-2">Secure Your Spot</h2>
                        <p className="text-slate-400 mb-8">Complete your details below to confirm your booking.</p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Name</label>
                                    <div className="relative">
                                        <User className="absolute left-4 top-3.5 text-slate-500" size={18} />
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-600"
                                            placeholder="Rahul Kumar"
                                            value={formData.name}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Email Address</label>
                                    <div className="relative">
                                        <Mail className="absolute left-4 top-3.5 text-slate-500" size={18} />
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-600"
                                            placeholder="rahul@example.com"
                                            value={formData.email}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Phone Number</label>
                                    <div className="relative">
                                        <Smartphone className="absolute left-4 top-3.5 text-slate-500" size={18} />
                                        <input
                                            type="tel"
                                            name="mobile"
                                            required
                                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-600"
                                            placeholder="+91 98765 43210"
                                            value={formData.mobile}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-slate-300">Number of Tickets</label>
                                    <div className="relative">
                                        <Ticket className="absolute left-4 top-3.5 text-slate-500" size={18} />
                                        <input
                                            type="number"
                                            name="quantity"
                                            min="1"
                                            max="10"
                                            required
                                            className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-orange-500 focus:ring-1 focus:ring-orange-500 outline-none transition-all placeholder:text-slate-600"
                                            placeholder="1"
                                            value={formData.quantity}
                                            onChange={handleInputChange}
                                        />
                                    </div>
                                </div>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                type="submit"
                                className="w-full bg-white text-black font-bold py-4 rounded-xl hover:bg-orange-400 hover:text-white transition-all shadow-lg hover:shadow-orange-500/20 mt-8 disabled:opacity-50 disabled:cursor-not-allowed"
                                disabled={isLoading}
                            >
                                Pay ₹{event.price * formData.quantity} (UPI/Card)
                            </motion.button>
                        </form>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Booking;
