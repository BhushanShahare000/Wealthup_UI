import ProgressBar from "./ProgressBar";

export default function WealthCard({ score = 43 }) {
    return (
        <section className="bg-white rounded-2xl p-4 sm:p-6 md:p-8 border border-blue-100 shadow-[0_4px_30px_rgba(59,130,246,0.12)]">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">

                <div className="relative flex flex-col justify-center items-center px-4">
                    <div className="relative">

                        <svg width="220" height="110" viewBox="0 0 220 110">
                            <defs>
                                <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                    <stop offset="0%" stopColor="#FB7185" />
                                    <stop offset="50%" stopColor="#FACC15" />
                                    <stop offset="100%" stopColor="#22C55E" />
                                </linearGradient>
                            </defs>


                            <path
                                d="M20,100 A90,90 0 0,1 200,100"
                                fill="none"
                                stroke="#F3F4F6"
                                strokeWidth="16"
                                strokeLinecap="round"
                            />
                            {/* Colored arc (partial based on score) */}
                            <path
                                d="M20,100 A90,90 0 0,1 140,25"
                                fill="none"
                                stroke="url(#gaugeGradient)"
                                strokeWidth="16"
                                strokeLinecap="round"
                            />
                            {/* Pointer marker */}
                            <circle cx="140" cy="25" r="6" fill="white" stroke="#FACC15" strokeWidth="2" />
                        </svg>

                        {/* Floating tooltip */}
                        <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-white text-gray-600 text-[10px] rounded-lg px-2 py-1 shadow-md border border-gray-100">
                            You need <span className="text-green-600 font-semibold">+27 points</span> to reach a{" "}
                            <span className="text-green-600 font-semibold">good score</span> of 70
                            <div className="absolute left-1/2 -bottom-1 -translate-x-1/2 w-2 h-2 rotate-45 bg-white border-b border-r border-gray-100"></div>
                        </div>

                        {/* Score inside gauge */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[30%] text-center">
                            <h2 className="text-6xl font-black text-red-500 tracking-tight">{score}</h2>
                            <p className="text-[11px] text-gray-500 font-semibold uppercase mt-1">
                                Current WealthUp Score
                            </p>
                        </div>
                    </div>


                    <div className="text-center mt-3">
                        <p className="text-[11px] text-gray-400 italic">
                            Better than <span className="text-gray-800 font-bold">46%</span> of peers
                        </p>
                    </div>
                </div>

                {/* Right Side (Financial + Breakdown)*/}
                <div className="flex flex-col gap-6 md:col-span-2">
                    {/* ---- Financial Independence ---- */}
                    <div className="bg-blue-50/40 border border-blue-100 rounded-2xl overflow-hidden">
                        <div className="p-4 text-center">
                            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                                Financial independence age
                            </p>
                        </div>

                        <div className="flex bg-white mx-4 rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                            {/* Current Trajectory */}
                            <div className="flex-1 p-4 text-center border-r border-gray-100">
                                <h3 className="text-2xl font-bold text-gray-700">65</h3>
                                <p className="text-[9px] text-gray-400 font-bold uppercase">
                                    Current Trajectory
                                </p>
                            </div>

                            {/* Potential */}
                            <div className="flex-1 p-4 text-center bg-blue-50/50 relative">
                                <div className="absolute top-1/2 left-0 -translate-x-1/2 -translate-y-1/2 bg-green-500 text-white text-[8px] px-2 py-0.5 rounded-sm font-bold flex items-center gap-1 z-10 whitespace-nowrap">
                                    <span className="w-1 h-1 bg-white rounded-full"></span> 27 years sooner!
                                </div>
                                <h3 className="text-2xl font-bold text-blue-600">38</h3>
                                <p className="text-[9px] text-blue-600 font-bold uppercase">
                                    Your Potential
                                </p>
                            </div>
                        </div>

                        {/* Bottom text */}
                        <div className="flex justify-between px-6 py-3 text-[9px] text-gray-400">
                            <p className="text-center flex-1">
                                Based on current savings <br /> you have
                            </p>
                            <p className="text-center flex-1 text-blue-600">
                                By following our <br /> personalized roadmap
                            </p>
                        </div>
                    </div>

                    {/* ---- Score Breakdown ---- */}
                    <div>
                        <h4 className="text-[11px] font-bold text-gray-800 uppercase tracking-wider mb-3">
                            Your score breakdown
                        </h4>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-x-6 gap-y-3">
                            <ProgressBar
                                label="Emergency Funds"
                                value={0}
                                gradientClasses="bg-gradient-to-r from-red-500 to-red-300"
                            />
                            <ProgressBar
                                label="Liquidity"
                                value={11}
                                gradientClasses="bg-gradient-to-r from-orange-400 to-yellow-400"
                            />
                            <ProgressBar
                                label="Investments"
                                value={20}
                                gradientClasses="bg-gradient-to-r from-red-400 via-yellow-400 to-green-400"
                            />
                            <ProgressBar
                                label="Health Insurance"
                                value={20}
                                gradientClasses="bg-gradient-to-r from-red-400 via-yellow-400 to-green-400"
                            />
                            <ProgressBar
                                label="Life Insurance"
                                value={7}
                                gradientClasses="bg-gradient-to-r from-red-400 to-yellow-400"
                            />
                            <ProgressBar
                                label="Savings"
                                value={16}
                                gradientClasses="bg-gradient-to-r from-red-400 via-yellow-400 to-green-400"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}