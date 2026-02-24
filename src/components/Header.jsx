import { useState } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-gray-800 shadow-[0_1px_15px_rgba(0,255,255,0.15)] p-4">
            <div className="container mx-auto flex justify-between items-center relative">
                {/* Logo */}
                <div className="text-xl font-mono font-bold tracking-tighter flex items-center gap-2 z-50">
                    &gt;_NEXUS_CNC<span className="w-3 h-5 bg-cyan-500 animate-pulse block"></span>
                </div>

                {/* Desktop Nav */}
                <nav className="hidden md:flex gap-8 text-sm font-bold text-white/70">
                    <a href="#" className="hover:text-[#00ffff] hover:glow-text transition-all duration-300">핵심 역량</a>
                    <a href="#" className="hover:text-[#00ffff] hover:glow-text transition-all duration-300">소재 스펙</a>
                    <a href="#" className="hover:text-[#00ffff] hover:glow-text transition-all duration-300">원격 측정</a>
                    <a href="#" className="hover:text-[#00ffff] hover:glow-text transition-all duration-300">터미널</a>
                </nav>

                {/* Desktop CTA */}
                <button className="hidden md:block text-[#00ffff] border border-[#00ffff]/50 px-6 py-2 text-xs font-mono font-bold tracking-widest hover:bg-[#00ffff]/10 hover:border-[#00ffff] transition-all duration-300 glow-border rounded-none">
                    [ 견적 초기화 ]
                </button>

                {/* Mobile Menu Toggle */}
                <button
                    className="md:hidden text-[#00ffff] z-50 p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                {/* Mobile Nav Overlay */}
                <div className={`
                    absolute top-full left-[-16px] w-[calc(100%+32px)] bg-[#050505]/95 backdrop-blur-xl border-b border-[#00ffff]/20 transition-all duration-300 flex flex-col items-center py-8 gap-6 md:hidden z-40
                    ${isMobileMenuOpen ? 'opacity-100 translate-y-0 visible' : 'opacity-0 -translate-y-4 invisible'}
                `}>
                    <a href="#" className="text-lg font-bold text-white/80 hover:text-[#00ffff] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>핵심 역량</a>
                    <a href="#" className="text-lg font-bold text-white/80 hover:text-[#00ffff] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>소재 스펙</a>
                    <a href="#" className="text-lg font-bold text-white/80 hover:text-[#00ffff] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>원격 측정</a>
                    <a href="#" className="text-lg font-bold text-white/80 hover:text-[#00ffff] transition-colors" onClick={() => setIsMobileMenuOpen(false)}>터미널</a>
                    <button className="mt-4 text-[#00ffff] border border-[#00ffff]/50 px-8 py-3 text-sm font-mono font-bold tracking-widest hover:bg-[#00ffff]/10 transition-colors w-11/12">
                        [ 견적 초기화 ]
                    </button>
                </div>
            </div>
        </header>
    );
};

export default Header;

