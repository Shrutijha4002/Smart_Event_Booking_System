import { Link } from 'react-router-dom';
import { Sparkles, User } from 'lucide-react';

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/30 backdrop-blur-lg border-b border-white/10 text-white">
            <div className="container mx-auto px-6 py-4 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold flex items-center gap-2">
                    <Sparkles className="text-purple-500" />
                    <span className="bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent font-extrabold tracking-tight">
                        Eventra
                    </span>
                </Link>
                <div className="flex items-center gap-8 font-medium">
                    <Link to="/" className="hover:text-purple-400 transition-colors text-gray-300 hover:text-white">Home</Link>
                    <Link to="/events" className="hover:text-purple-400 transition-colors text-gray-300 hover:text-white">Explore</Link>
                    <Link to="/admin" className="flex items-center gap-2 bg-white/5 px-5 py-2 rounded-full hover:bg-white/10 transition-all border border-white/10 hover:border-purple-500/50">
                        <User size={18} className="text-purple-400" />
                        <span>Admin</span>
                    </Link>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
