export default function StepCard({
    step,
    title,
    desc,
    button,
    pts,
    critical = false,
    locked = false,
    children,
}) {
    if (locked) {
        return (
            <div className="bg-white border border-gray-200 rounded-2xl p-6 flex flex-col justify-between h-full w-full max-w-[400px]">
                <div>
                    <p className="text-xs text-gray-400 font-semibold mb-3">
                        Step {step}
                    </p>
                    <h4 className="text-lg font-bold text-gray-900 mb-3 leading-snug">{title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">
                        {desc}
                    </p>
                </div>

                <div className="mt-8">
                    <button className="w-full bg-gray-100 text-gray-400 py-3.5 rounded-full flex items-center justify-center gap-3 cursor-not-allowed">
                        <span className="text-sm font-semibold">{button}</span>
                        <span className="bg-green-100 text-green-600 text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                            {pts}
                        </span>
                    </button>

                    <div className="flex items-center justify-center gap-1.5 mt-4">
                        <svg
                            className="w-3.5 h-3.5 text-red-400"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <span className="text-[11px] text-gray-500">
                            Complete step 1 (critical) to unlock
                        </span>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div
            className={`bg-white rounded-2xl w-full max-w-[400px] p-6 flex flex-col h-full ${critical
                ? "border-2 border-blue-200 shadow-md"
                : "border border-gray-100 shadow-sm"
                }`}
        >
            <div className="mb-2 flex-1">
                <p className={`text-xs font-bold uppercase mb-2 ${critical ? "text-red-500" : "text-gray-400"}`}>
                    Step {step}: {critical ? "Critical" : ""}
                </p>
                <h4 className="text-lg font-bold text-gray-900 mb-2 leading-snug">
                    {title}
                </h4>
                <p className="text-xs text-gray-500 leading-relaxed">{desc}</p>

                {children && <div className="mt-3">{children}</div>}
            </div>

            <div className="mt-4">
                <button className="w-full bg-gradient-to-r from-blue-700 to-blue-500 text-white font-bold py-3.5 rounded-full flex items-center justify-center gap-3 hover:brightness-110 active:scale-[0.98] transition-all">
                    <span className="text-sm">{button}</span>
                    <span className="bg-blue-400/50 text-white text-[10px] px-2.5 py-0.5 rounded-full font-bold">
                        {pts}
                    </span>
                </button>

                {critical && (
                    <div className="flex items-center gap-1.5 justify-center mt-4">
                        <svg
                            className="w-3.5 h-3.5 text-blue-600"
                            fill="currentColor"
                            viewBox="0 0 20 20"
                        >
                            <path
                                fillRule="evenodd"
                                d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                                clipRule="evenodd"
                            />
                        </svg>
                        <span className="text-[11px] text-slate-800">
                            <span className="font-bold">Express setup:</span>{" "}
                            <span className="text-gray-400">Complete in under 3 minutes</span>
                        </span>
                    </div>
                )}
            </div>
        </div>
    );
}