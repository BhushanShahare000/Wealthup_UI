export default function Header({ name = "Ankit" }) {
    return (
        <header className="py-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                    <h1 className="text-[22px] font-normal leading-none" style={{ fontFamily: 'var(--font-inter)', color: '#294F7C' }}>
                        Good Morning, <span className="font-bold">{name}!</span>
                    </h1>
                    <p className="text-sm text-slate-500 mt-2" style={{ fontFamily: 'var(--font-inter)' }}>
                        At <span className="font-bold text-slate-800">28</span>, your income is strong, but your wealth efficiency is lagging.
                    </p>
                </div>
                <div className="bg-green-50/50 text-green-600 text-sm px-4 py-1.5 rounded-full border border-green-100 flex items-center gap-2 font-bold shadow-sm">
                    <span className="w-4 h-4 bg-green-500 rounded-full flex items-center justify-center">
                        <svg className="w-2.5 h-2.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" />
                        </svg>
                    </span>
                    Verified Analysis
                </div>
            </div>
        </header>
    );
}