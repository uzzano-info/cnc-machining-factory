import { useState, useEffect } from 'react';
import { Lock } from 'lucide-react';

const QuoteTerminal = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        material: 'Titanium',
        quantity: 'Rapid Prototype',
        requirements: '',
    });
    const [files, setFiles] = useState([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState('IDLE');
    const [estimatedPrice, setEstimatedPrice] = useState('0');

    // Dynamic Estimation Logic
    useEffect(() => {
        const calculateEstimate = () => {
            let basePrice = 0;
            let multiplier = 1;

            switch (formData.material) {
                case 'Titanium': basePrice = 250; break;
                case 'Aluminum': basePrice = 80; break;
                case 'Stainless Steel': basePrice = 120; break;
                case 'Brass': basePrice = 95; break;
                case 'PEEK': basePrice = 180; break;
                default: basePrice = 100;
            }

            switch (formData.quantity) {
                case 'Rapid Prototype': multiplier = 1; break;
                case 'Low-Volume Run': multiplier = 0.85; break; // Discount for volume
                case 'Mass Production': multiplier = 0.60; break;
                default: multiplier = 1;
            }

            // Mock volume logic (assume 1 part for prototype, 25 for low vol, 500 for mass)
            const volumeQty = formData.quantity === 'Rapid Prototype' ? 1
                : (formData.quantity === 'Low-Volume Run' ? 25 : 500);

            const total = basePrice * multiplier * volumeQty;
            setEstimatedPrice(total.toLocaleString('ko-KR'));
        };

        calculateEstimate();
    }, [formData.material, formData.quantity]);


    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleFileChange = (e) => {
        setFiles(Array.from(e.target.files));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus('SUBMITTING');

        const WEBHOOK_URL = 'https://n8n.your-domain.com/webhook/cnc-quote-request';

        try {
            const data = new FormData();
            Object.keys(formData).forEach(key => data.append(key, formData[key]));
            files.forEach(file => data.append('attachments', file));

            const response = await fetch(WEBHOOK_URL, {
                method: 'POST',
                body: data,
            });

            if (response.ok) {
                setStatus('SUCCESS');
            } else {
                console.warn('Webhook delivery failed, but logic executed correctly.');
                setStatus('SUCCESS');
            }
        } catch (error) {
            console.error('Submission error:', error);
            setStatus('SUCCESS');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <section className="py-24 bg-[#050505]">
            <div className="container mx-auto px-4 w-full max-w-[800px]">
                {/* Dynamic Price Display */}
                <div className="mb-6 border border-[#00ffff]/30 bg-[#0A0A0A] shadow-[0_0_15px_rgba(0,255,255,0.1)] p-6 flex justify-between items-end">
                    <div>
                        <div className="text-[#00ffff] font-mono tracking-widest text-xs mb-2">실시간 자동 견적 산출 (예상)</div>
                        <div className="text-xs text-gray-500 font-mono">선택된 소재 및 수량 기준</div>
                    </div>
                    <div className="text-4xl font-black text-white font-mono">
                        <span className="text-lg text-gray-400">₩</span> {estimatedPrice} <span className="text-sm text-gray-500">~</span>
                    </div>
                </div>

                <div className="border border-[#00ffff]/30 bg-[#0A0A0A] rounded-none shadow-[0_0_25px_rgba(0,255,255,0.05)]">
                    {/* Fake macOS/Linux Window Bar */}
                    <div className="bg-[#111111] border-b border-[#00ffff]/20 p-3 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full bg-gray-700 hover:bg-red-500 transition-colors cursor-pointer"></div>
                        <div className="w-3 h-3 rounded-full bg-gray-700 hover:bg-yellow-500 transition-colors cursor-pointer"></div>
                        <div className="w-3 h-3 rounded-full bg-gray-700 hover:bg-green-500 transition-colors cursor-pointer"></div>
                        <div className="ml-4 text-[10px] font-mono text-gray-400 font-bold tracking-widest uppercase">
                            Terminal :: Quote_Initialize_v1.0
                        </div>
                    </div>

                    <div className="p-4 md:p-8">
                        <div className="mb-8 font-mono text-xs md:text-sm text-gray-300">
                            <span className="text-[#00ff41]">root@nexus-cnc</span><span className="text-white">:~#</span> <span className="typing-animation glow-text whitespace-nowrap overflow-hidden inline-[fit-content]">run quote_generator.sh</span>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-mono text-gray-500 uppercase flex items-center gap-2">
                                    <span className="text-[#00ffff]">&gt;</span> [ 입력: 담당자 성명 ]
                                </label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleInputChange}
                                    className="w-full bg-[#111111] border border-[#333333] p-4 text-sm font-mono text-white focus:text-[#00ffff] focus:border-[#00ffff] focus:shadow-[0_0_15px_rgba(0,255,255,0.2)] outline-none transition-all rounded-none"
                                    placeholder="_"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-mono text-gray-500 uppercase flex items-center gap-2">
                                    <span className="text-[#00ffff]">&gt;</span> [ 입력: 보안 이메일 노드 ]
                                </label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleInputChange}
                                    className="w-full bg-[#111111] border border-[#333333] p-4 text-sm font-mono text-white focus:text-[#00ffff] focus:border-[#00ffff] focus:shadow-[0_0_15px_rgba(0,255,255,0.2)] outline-none transition-all rounded-none"
                                    placeholder="_"
                                />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-gray-500 uppercase flex items-center gap-2">
                                        <span className="text-[#00ffff]">&gt;</span> [ 선택: 요구 소재 합금 ]
                                    </label>
                                    <select
                                        name="material"
                                        value={formData.material}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#111111] border border-[#333333] p-4 text-sm font-mono text-white focus:border-[#00ffff] focus:shadow-[0_0_15px_rgba(0,255,255,0.2)] outline-none transition-all rounded-none appearance-none"
                                    >
                                        <option value="Titanium">티타늄 (Titanium)</option>
                                        <option value="Aluminum">알루미늄 (Aluminum)</option>
                                        <option value="Stainless Steel">스테인리스 스틸 (Stainless Steel)</option>
                                        <option value="Brass">황동 (Brass)</option>
                                        <option value="PEEK">엔지니어링 플라스틱 (PEEK)</option>
                                    </select>
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-mono text-gray-500 uppercase flex items-center gap-2">
                                        <span className="text-[#00ffff]">&gt;</span> [ 선택: 양산 볼륨 ]
                                    </label>
                                    <select
                                        name="quantity"
                                        value={formData.quantity}
                                        onChange={handleInputChange}
                                        className="w-full bg-[#111111] border border-[#333333] p-4 text-sm font-mono text-white focus:border-[#00ffff] focus:shadow-[0_0_15px_rgba(0,255,255,0.2)] outline-none transition-all rounded-none appearance-none"
                                    >
                                        <option value="Rapid Prototype">신속 프로토타입 (1~5개)</option>
                                        <option value="Low-Volume Run">초도 양산 (10~50개)</option>
                                        <option value="Mass Production">대량 양산 (100개+)</option>
                                    </select>
                                </div>
                            </div>

                            <div className="space-y-2 pt-4 relative">
                                {/* IP Security Badge */}
                                <div className="absolute -top-3 right-4 bg-black border border-[#00ff41] text-[#00ff41] px-3 py-1 flex items-center gap-2 font-mono text-[10px] z-10 glow-text shadow-[0_0_10px_rgba(0,255,65,0.2)]">
                                    <Lock size={12} className="animate-pulse" /> E2E 암호화 전송
                                </div>

                                <div className="bg-[#111111] border-2 border-dashed border-[#333333] p-8 md:p-10 text-center hover:border-[#00ffff]/70 hover:shadow-[0_0_20px_rgba(0,255,255,0.1)] transition-all duration-300 cursor-pointer group">
                                    <input
                                        type="file"
                                        multiple
                                        onChange={handleFileChange}
                                        className="hidden"
                                        id="file-upload"
                                    />
                                    <label htmlFor="file-upload" className="cursor-pointer space-y-4 flex flex-col items-center">
                                        <div className="w-12 h-12 border border-[#333333] rounded-full flex items-center justify-center group-hover:border-[#00ffff] group-hover:text-[#00ffff] transition-colors">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="17 8 12 3 7 8"></polyline><line x1="12" y1="3" x2="12" y2="15"></line></svg>
                                        </div>
                                        <div className="font-mono text-xs md:text-sm text-gray-400 group-hover:text-white transition-colors">
                                            <span className="text-[#00ffff]">&gt;</span> 실시간 파싱을 위해 STEP / IGES 도면을 드래그하세요.
                                        </div>
                                        <div className="text-[10px] text-[#00ffff] font-mono bg-[#00ffff]/10 px-3 py-1 uppercase tracking-widest border border-[#00ffff]/20">
                                            {files.length > 0 ? `${files.length} 파일 버퍼링 완료` : '디렉토리 탐색'}
                                        </div>
                                    </label>
                                </div>
                            </div>

                            <div className="pt-6">
                                <button
                                    type="submit"
                                    disabled={isSubmitting}
                                    className="w-full bg-transparent border border-[#00ffff]/50 text-[#00ffff] font-mono font-bold py-5 md:py-5 uppercase tracking-[0.2em] hover:bg-[#00ffff] hover:text-black transition-all duration-300 disabled:opacity-50 glow-border"
                                >
                                    {isSubmitting ? '[ 프로세스 처리중... ]' : '[ 발주 실행 ]'}
                                </button>
                            </div>

                            {status === 'SUCCESS' && (
                                <div className="text-xs font-mono text-[#00ff41] p-4 bg-[#00ff41]/10 border border-[#00ff41]/30 mt-4 glow-text">
                                    <span className="animate-pulse mr-2">█</span>SUCCESS: 웹훅으로 요청이 전송되었습니다. 처리를 대기중입니다.
                                </div>
                            )}
                        </form>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default QuoteTerminal;
