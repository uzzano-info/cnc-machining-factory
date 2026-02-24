const Footer = () => {
    return (
        <footer className="py-12 border-t border-[#333333] bg-[#050505]">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
                    <div className="flex flex-col md:flex-row gap-4 md:gap-8 text-xs font-mono text-gray-500 tracking-widest uppercase">
                        <div className="flex items-center gap-2">
                            <div className="w-1.5 h-1.5 bg-[#00ff41] rounded-full shadow-[0_0_5px_#00ff41]"></div>
                            시스템 상태: 보안 연결됨
                        </div>
                        <div className="hidden md:block text-white/40">|</div>
                        <div className="text-[#00ffff]">ISO_9001:2015_인증_완료</div>
                    </div>

                    <div className="flex flex-wrap gap-4 md:gap-8 text-xs font-mono text-gray-500 uppercase tracking-widest">
                        <a href="#" className="hover:text-[#00ffff] hover:glow-text transition-colors">[ 개인정보_보안규정 ]</a>
                        <a href="#" className="hover:text-[#00ffff] hover:glow-text transition-colors">[ 서비스_이용약관 ]</a>
                    </div>
                </div>

                <div className="pt-8 border-t border-[#111111] text-xs font-mono text-gray-700 text-center uppercase tracking-[0.3em]">
                    © 2026 <span className="text-gray-500">NEXUS_CNC</span> // 모든_시스템_정상_작동중.<span className="animate-pulse">_</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
