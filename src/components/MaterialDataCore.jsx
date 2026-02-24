const MaterialDataCore = () => {
    return (
        <section className="py-32 bg-[#050505]">
            <div className="container mx-auto px-4 max-w-6xl">
                <div className="mb-16">
                    <h2 className="text-3xl font-bold flex items-center gap-4">
                        <span className="w-12 h-px bg-[#00ffff] glow-border"></span>
                        MATERIAL_DATA_CORE
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 md:grid-rows-2 gap-6 h-auto md:h-[600px]">

                    {/* Card 1: Titanium (Large span) */}
                    <div className="group bg-[#111111] border border-[#333333] p-8 md:col-span-2 md:row-span-2 hover:border-[#00ffff] hover:shadow-[0_0_30px_rgba(0,255,255,0.15)] transition-all duration-500 flex flex-col justify-between relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-[#00ffff]/10 to-transparent pointer-events-none transition-opacity duration-500 opacity-0 group-hover:opacity-100"></div>

                        <div>
                            <div className="flex justify-between items-center mb-8">
                                <div className="text-xs font-mono text-gray-500 tracking-widest">01 // 금속</div>
                                <div className="text-[10px] font-mono text-[#00ffff] bg-[#00ffff]/10 px-3 py-1 border border-[#00ffff]/30">항공우주 등급</div>
                            </div>
                            <h3 className="text-3xl md:text-5xl font-black mb-4 md:mb-6 tracking-tight">
                                소재_ID: <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">TI-6AL-4V</span>
                            </h3>
                            <p className="text-gray-400 max-w-md text-sm md:text-lg leading-relaxed">
                                중량 대비 뛰어난 강도. 극한의 항공우주 및 생체역학 애플리케이션에 적합하도록 엔지니어링 됨.
                            </p>
                        </div>

                        <div className="mt-8 md:mt-12 flex justify-between items-end border-t border-[#333333] pt-6 group-hover:border-[#00ffff]/50 transition-colors">
                            <div className="space-y-1">
                                <div className="text-[10px] md:text-xs font-mono text-gray-500 uppercase">인장 강도</div>
                                <div className="text-xl md:text-2xl font-mono text-white">950 <span className="text-xs md:text-sm text-gray-500">MPa</span></div>
                            </div>
                            <div className="w-8 h-8 md:w-10 md:h-10 border border-[#333333] flex items-center justify-center group-hover:border-[#00ffff] group-hover:text-[#00ffff] transition-colors cursor-pointer bg-[#0A0A0A]">
                                <span className="font-mono text-base md:text-lg">+</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 2: Aluminum */}
                    <div className="group bg-[#111111] border border-[#333333] p-6 hover:border-[#ff00ff]/60 hover:shadow-[0_0_20px_rgba(255,0,255,0.1)] transition-all duration-500 flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-mono text-gray-500 tracking-widest mb-6">02 // 금속</div>
                            <h3 className="text-xl md:text-2xl font-black mb-3 tracking-tight">소재_ID: AL-7075-T6</h3>
                            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                                항공기 등급의 알루미늄. 탁월한 피로 저항성과 결합된 최적의 가공성.
                            </p>
                        </div>
                        <div className="mt-6 md:mt-8 flex justify-between items-center border-t border-[#333333] pt-4 group-hover:border-[#ff00ff]/50 transition-colors">
                            <div className="text-[10px] md:text-xs font-mono text-[#ff00ff]">항복 강도: 503 MPa</div>
                            <div className="w-8 h-8 border border-[#333333] flex items-center justify-center group-hover:border-[#ff00ff] group-hover:text-[#ff00ff] transition-colors cursor-pointer bg-[#0A0A0A]">
                                <span className="font-mono text-sm">+</span>
                            </div>
                        </div>
                    </div>

                    {/* Card 3: Engineering Plastics */}
                    <div className="group bg-[#111111] border border-[#333333] p-6 hover:border-[#00ff41]/60 hover:shadow-[0_0_20px_rgba(0,255,65,0.1)] transition-all duration-500 flex flex-col justify-between">
                        <div>
                            <div className="text-xs font-mono text-gray-500 tracking-widest mb-6">03 // 폴리머</div>
                            <h3 className="text-xl md:text-2xl font-black mb-3 tracking-tight">소재_ID: PEEK / DELRIN</h3>
                            <p className="text-xs md:text-sm text-gray-400 leading-relaxed">
                                고성능 엔지니어링 플라스틱. 복잡한 내부 부품을 위한 우수한 열 안정성 및 내화학성.
                            </p>
                        </div>
                        <div className="mt-6 md:mt-8 flex justify-between items-center border-t border-[#333333] pt-4 group-hover:border-[#00ff41]/50 transition-colors">
                            <div className="text-[10px] md:text-xs font-mono text-[#00ff41]">최대 작동 온도: 260°C</div>
                            <div className="w-8 h-8 border border-[#333333] flex items-center justify-center group-hover:border-[#00ff41] group-hover:text-[#00ff41] transition-colors cursor-pointer bg-[#0A0A0A]">
                                <span className="font-mono text-sm">+</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default MaterialDataCore;
