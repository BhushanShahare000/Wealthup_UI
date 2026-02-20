import StepCard from "./StepCard";

export default function Roadmap() {
    return (
        <section className="bg-gradient-to-b from-blue-50/40 to-white rounded-3xl shadow-[0_0_40px_rgba(0,82,255,0.06)] p-4 sm:p-6 md:p-8 border border-blue-100 shadow-blue-200">
            <h3 className="text-2xl font-normal text-slate-800 mb-8 tracking-normal leading-none">
                Your personalized roadmap to{" "}
                <span className="font-bold text-blue-900">70+ WealthUp</span> score
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 justify-items-center">
                <StepCard
                    step="1"
                    critical
                    title="Build your safety net (Emergency fund)"
                    desc="Ankit, avoid a potential 2-year setback. Build your emergency fund to be risk-free within the next 6 months."
                    button="Start Investing Today"
                    pts="+20 pts"
                >
                    <div className="mt-2">
                        <p className="text-xs text-gray-500 mb-3">
                            I can commit to saving{" "}
                            <span className="font-bold text-gray-800">₹500</span>{" "}
                            monthly
                        </p>

                        <div className="flex flex-wrap gap-2 mb-5">
                            {["500", "1,000", "5,000", "6,000"].map((amt) => (
                                <button
                                    key={amt}
                                    className={`text-xs px-3.5 py-1.5 rounded-md border font-medium ${amt === "1,000"
                                        ? "border-blue-500 bg-blue-50 text-blue-600"
                                        : "border-gray-200 text-gray-500 hover:border-blue-200 transition-all"
                                        }`}
                                >
                                    ₹{amt}
                                </button>
                            ))}
                            <span className="text-xs text-gray-300 italic px-2 flex items-center">₹ Enter amount</span>
                        </div>

                        <div>
                            <p className="text-xs text-gray-500 mb-3">
                                Recommended Funds (Top performers)
                            </p>
                            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                                {/* Fund 1 */}
                                <div className="min-w-[150px] bg-white border border-gray-100 rounded-xl p-2.5 shadow-sm flex items-center gap-2.5">
                                    <div className="w-9 h-9 bg-red-50 rounded-lg flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                                            <rect width="24" height="24" rx="4" fill="#DC2626" fillOpacity="0.15" />
                                            <path d="M7 7h4v4H7V7zm6 0h4v4h-4V7zm-6 6h4v4H7v-4zm6 0h4v4h-4v-4z" fill="#DC2626" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-gray-800 leading-tight">
                                            HDFC Mid-Cap Fund
                                        </p>
                                        <p className="text-[10px] text-green-500 font-bold">
                                            26.6% <span className="text-gray-400 font-normal">(3Y)</span>
                                        </p>
                                    </div>
                                </div>
                                {/* Fund 2 */}
                                <div className="min-w-[150px] bg-white border border-gray-100 rounded-xl p-2.5 shadow-sm flex items-center gap-2.5 relative">
                                    <div className="w-9 h-9 bg-orange-50 rounded-lg flex items-center justify-center shrink-0">
                                        <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none">
                                            <circle cx="12" cy="12" r="10" fill="#F97316" fillOpacity="0.15" />
                                            <circle cx="12" cy="12" r="5" fill="#F97316" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-[11px] font-bold text-gray-800 leading-tight">
                                            Bandhan Small Ca...
                                        </p>
                                        <p className="text-[10px] text-green-500 font-bold">
                                            32% <span className="text-gray-400 font-normal">(3Y)</span>
                                        </p>
                                    </div>
                                    <div className="absolute right-0 top-1/2 -translate-y-1/2 bg-white p-1 rounded-full shadow border border-gray-100">
                                        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </StepCard>

                <StepCard
                    step="2"
                    title="Optimize investments"
                    desc="Invest regularly to build long-term wealth. Explore diversified mutual funds and asset allocation strategies tailored to your risk profile."
                    button="Begin Investing"
                    pts="+12 pts"
                    locked
                />

                <StepCard
                    step="3"
                    title="Maximize growth"
                    desc="Accelerate your financial future by reviewing advanced growth options, retirement planning, and tax-efficient investment vehicles."
                    button="Analyse your Mutual Funds"
                    pts="+8 pts"
                    locked
                />
            </div>
        </section>
    );
}