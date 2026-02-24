const PrecisionTelemetry = () => {
    return (
        <section className="py-24 border-y border-[#333333] bg-[#050505] relative overflow-hidden">
            {/* Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#00ffff]/5 blur-[120px] rounded-full pointer-events-none"></div>

            <div className="container mx-auto px-4 relative z-10">
                <div className="mb-16">
                    <h2 className="text-[#00ffff] font-mono text-lg md:text-xl tracking-widest glow-text">
                        &lt; 5축 원격 측정 /&gt;
                    </h2>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
                    {/* Column 1: Tolerance */}
                    <div className="bg-[#0A0A0A] border border-[#222222] p-6 md:p-8 flex flex-col justify-between group hover:border-[#00ffff]/50 transition-colors duration-500">
                        <div>
                            <h3 className="text-gray-500 font-mono text-xs tracking-widest uppercase mb-4 md:mb-6">위치 정밀도</h3>
                            <div className="text-4xl md:text-5xl font-black text-white mb-2 md:mb-4 tracking-tighter">±0.002 <span className="text-xl md:text-2xl text-gray-400">mm</span></div>
                            <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed mb-6 md:mb-8">
                                항공우주, 광학 및 센서 핵심 부품을 위한 마이크론 단위의 정밀 가공.
                            </p>
                        </div>
                        <div className="w-full h-1 bg-[#222222] overflow-hidden">
                            <div className="h-full bg-[#00ffff] w-[98%] shadow-[0_0_10px_#00ffff]"></div>
                        </div>
                    </div>

                    {/* Column 2: Spindle Speed */}
                    <div className="bg-[#0A0A0A] border border-[#222222] p-6 md:p-8 flex flex-col justify-between group hover:border-[#00ffff]/50 transition-colors duration-500 relative overflow-hidden">
                        <div className="absolute -right-10 -top-10 w-32 md:w-40 h-32 md:h-40 border border-[#222222] rounded-full group-hover:border-[#00ffff]/30 group-hover:scale-110 transition-all duration-700 flex items-center justify-center">
                            <div className="w-16 md:w-20 h-16 md:h-20 border border-dashed border-[#333333] rounded-full group-hover:animate-spin-slow"></div>
                        </div>
                        <div className="relative z-10">
                            <h3 className="text-gray-500 font-mono text-xs tracking-widest uppercase mb-4 md:mb-6">스핀들 속도</h3>
                            <div className="text-4xl md:text-5xl font-black text-white mb-2 md:mb-4 tracking-tighter">24,000 <span className="text-xl md:text-2xl text-gray-400">RPM</span></div>
                            <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed">
                                초고속 가공을 통한 티타늄 및 강철 합금의 압도적인 표면 품질 보장.
                            </p>
                        </div>
                    </div>

                    {/* Column 3: Automation & CEO Feature */}
                    <div className="bg-[#0A0A0A] border border-[#222222] p-6 md:p-8 flex flex-col justify-between group hover:border-[#00ffff]/50 transition-colors duration-500">
                        <div>
                            <div className="flex justify-between items-start mb-4 md:mb-6">
                                <h3 className="text-gray-500 font-mono text-xs tracking-widest uppercase">공장 가동 상태</h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-[#00ff41] rounded-full animate-pulse shadow-[0_0_8px_#00ff41]"></div>
                                    <span className="text-[#00ff41] font-mono text-[10px] tracking-widest">ONLINE</span>
                                </div>
                            </div>
                            <div className="text-4xl md:text-5xl font-black text-white mb-2 md:mb-4 tracking-tighter">24/7 <span className="text-xl md:text-2xl text-gray-400">가동중</span></div>
                            <p className="text-gray-400 font-light text-xs md:text-sm leading-relaxed">
                                AI 최적화 툴패스와 자동화 로봇 텐딩으로 구현된 무인 제조 시스템.
                            </p>
                            {/* CEO Feature: Active Machines Metric */}
                            <div className="mt-4 pt-4 border-t border-[#222222] flex justify-between items-center group-hover:border-[#00ffff]/30 transition-colors">
                                <span className="text-[10px] font-mono text-gray-500 uppercase">Live_Spindle_Load</span>
                                <span className="text-xs font-mono text-[#00ffff] glow-text">92.4%</span>
                            </div>
                        </div>
                        <div className="mt-6 md:mt-8 grid grid-cols-6 gap-2">
                            {[...Array(18)].map((_, i) => (
                                <div key={i} className={`h-1 ${Math.random() > 0.2 ? 'bg-[#00ffff]/50 shadow-[0_0_5px_rgba(0,255,255,0.3)]' : 'bg-[#333]'} transition-colors duration-1000`}></div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PrecisionTelemetry;
