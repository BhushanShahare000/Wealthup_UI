export default function ProgressBar({ label, value, gradientClasses }) {
    const percentage = (value / 20) * 100;
    return (
        <div>
            <div className="flex justify-between text-[10px] font-bold text-gray-800 mb-1">
                <span>{label}</span>
                <span className="text-gray-400 font-medium">{value}/20</span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-2">
                <div
                    className={`h-2 rounded-full ${gradientClasses}`}
                    style={{ width: `${percentage}%` }}
                ></div>
            </div>
        </div>
    );
}