import { ArrowRight, Sparkles, Music, Mic, Monitor, Trophy, Star, ShieldCheck, Zap, Globe } from 'lucide-react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Home = () => {
    const fadeIn = {
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
    };

    const staggerContainer = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.2
            }
        }
    };

    return (
        <div className="min-h-screen bg-neutral-950 text-white overflow-hidden relative selection:bg-orange-500/30 font-sans">
            {/* Ambient Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-orange-600/10 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
            </div>

            {/* Hero Section */}
            <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="max-w-4xl mx-auto space-y-8"
                >
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.2, duration: 0.5 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-orange-300 text-xs font-semibold tracking-wide uppercase mb-4 backdrop-blur-sm shadow-sm hover:bg-white/10 transition-colors cursor-default"
                    >
                        <Sparkles size={14} className="text-yellow-400" />
                        <span>India's Premier Event Platform</span>
                    </motion.div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight text-white mb-6">
                        Desi Vibes, <br />
                        <span className="bg-gradient-to-r from-orange-500 via-pink-500 to-purple-600 bg-clip-text text-transparent animate-gradient-x">Global Standards.</span>
                    </h1>

                    <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
                        From the electric energy of <span className="text-white font-medium">Sunburn Goa</span> to the soul of <span className="text-white font-medium">Sufi Nights</span> in Delhi.
                        Book seamless experiences with India's most trusted event partner.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-6 justify-center mt-12">
                        <Link to="/events" className="group relative px-8 py-4 bg-white text-black rounded-full font-bold text-lg transition-transform hover:scale-105 active:scale-95 flex items-center justify-center gap-2 overflow-hidden w-full sm:w-auto shadow-[0_0_40px_-10px_rgba(255,255,255,0.3)]">
                            <span className="relative z-10 flex items-center gap-2">Book Now <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></span>
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-200 via-pink-200 to-purple-200 opacity-0 group-hover:opacity-100 transition-opacity z-0"></div>
                        </Link>
                        <Link to="/admin" className="px-8 py-4 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-semibold text-lg transition-all backdrop-blur-md hover:border-white/30 active:scale-95 w-full sm:w-auto hover:shadow-[0_0_20px_-5px_rgba(255,255,255,0.1)]">
                            List Your Event
                        </Link>
                    </div>

                    {/* Trust Badges */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8, duration: 1 }}
                        className="pt-12 flex items-center justify-center gap-8 text-slate-500 text-sm font-medium uppercase tracking-widest"
                    >
                        <span>Verified Events</span>
                        <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                        <span>Instant UPI Refund</span>
                        <span className="w-1 h-1 bg-slate-700 rounded-full"></span>
                        <span>24/7 Support</span>
                    </motion.div>
                </motion.div>
            </section>

            {/* Trending Collections */}
            <section className="relative z-10 py-24 px-6 md:px-12 bg-neutral-900/50 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        variants={fadeIn}
                        className="text-center mb-16"
                    >
                        <h2 className="text-3xl md:text-5xl font-bold mb-4">Trending Collections</h2>
                        <p className="text-slate-400 max-w-xl mx-auto">Curated experiences for every mood. Whether you want to rage or relax.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: "Live Concerts", icon: <Music className="w-6 h-6" />, color: "from-blue-500 to-purple-500", count: "120+ Events" },
                            { name: "Standup Comedy", icon: <Mic className="w-6 h-6" />, color: "from-yellow-400 to-orange-500", count: "45+ Shows" },
                            { name: "Tech Summits", icon: <Monitor className="w-6 h-6" />, color: "from-cyan-400 to-blue-600", count: "30+ Meetups" },
                            { name: "Sports Screening", icon: <Trophy className="w-6 h-6" />, color: "from-green-400 to-emerald-600", count: "15+ Live" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                whileHover={{ y: -5 }}
                                className="group relative bg-neutral-900 border border-white/5 rounded-2xl p-6 overflow-hidden hover:border-white/20 transition-all cursor-pointer"
                            >
                                <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${item.color} opacity-10 rounded-bl-full blur-xl group-hover:opacity-20 transition-opacity`}></div>
                                <div className="relative z-10">
                                    <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:bg-white/10 transition-colors border border-white/5">
                                        {item.icon}
                                    </div>
                                    <h3 className="text-xl font-bold mb-1">{item.name}</h3>
                                    <p className="text-sm text-slate-500">{item.count}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Experience Section */}
            <section className="relative z-10 py-32 px-6 bg-black">
                <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl md:text-6xl font-black leading-tight mb-6">
                            Not Just a Ticket. <br />
                            <span className="text-slate-500">It's an Experience.</span>
                        </h2>
                        <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                            We believe booking an event should be as exciting as attending it.
                            Our platform is built for speed, security, and simplicity.
                        </p>

                        <div className="space-y-6">
                            {[
                                { title: "Instant Access", desc: "Get your QR tickets delivered instantly via WhatsApp & Email.", icon: <Zap className="text-yellow-400" /> },
                                { title: "Secure Payments", desc: "Bank-grade security with support for all UPI apps and Cards.", icon: <ShieldCheck className="text-green-400" /> },
                                { title: "Global Reach", desc: "From local gigs to international festivals, we cover it all.", icon: <Globe className="text-blue-400" /> }
                            ].map((feat, idx) => (
                                <div key={idx} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                                    <div className="mt-1">{feat.icon}</div>
                                    <div>
                                        <h4 className="font-bold text-lg">{feat.title}</h4>
                                        <p className="text-slate-500 text-sm mt-1">{feat.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-orange-500 to-purple-600 rounded-3xl blur-2xl opacity-20 animate-pulse"></div>
                        <img
                            src="https://images.unsplash.com/photo-1429962714451-bb934ecdc4ec?q=80&w=1000&auto=format&fit=crop"
                            alt="Concert Crowd"
                            className="relative rounded-3xl border border-white/10 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500 grayscale hover:grayscale-0"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="relative z-10 py-24 px-6 md:px-12">
                <div className="max-w-5xl mx-auto text-center">
                    <h2 className="text-3xl font-bold mb-12">Loved by 10,000+ Fans</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            { name: "Rohan Das", loc: "Mumbai", text: "The booking process was buttery smooth. Got my Diljit tickets in seconds!", rate: 5 },
                            { name: "Priya Sharma", loc: "Bangalore", text: "Finally an Indian platform that looks and feels premium. Love the design!", rate: 5 },
                            { name: "Arjun Reddy", loc: "Hyderabad", text: "Customer support helped me upgrade my seats instantly. Superb service.", rate: 5 }
                        ].map((review, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-white/5 p-8 rounded-2xl border border-white/5 text-left"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(review.rate)].map((_, r) => <Star key={r} size={16} className="fill-yellow-400 text-yellow-400" />)}
                                </div>
                                <p className="text-slate-300 mb-6 italic">"{review.text}"</p>
                                <div>
                                    <p className="font-bold text-white">{review.name}</p>
                                    <p className="text-slate-500 text-xs uppercase tracking-wider">{review.loc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Footer */}
            <section className="relative z-10 py-20 px-6 border-t border-white/10 bg-neutral-900">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-black">Ready to make memories?</h2>
                    <p className="text-slate-400 text-lg">Join thousands of others discovering the best events in their city.</p>
                    <Link to="/events" className="inline-block px-10 py-4 bg-white text-black rounded-full font-bold text-xl hover:scale-105 transition-transform shadow-[0_0_30px_-5px_rgba(255,255,255,0.4)]">
                        Get Started Now
                    </Link>
                    <p className="text-slate-600 text-sm mt-8">© 2024 Eventra India Pvt Ltd. All rights reserved.</p>
                </div>
            </section>
        </div>
    );
};

export default Home;
