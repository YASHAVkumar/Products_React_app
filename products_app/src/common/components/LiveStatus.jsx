function LiveStatus({ isConnected }) {

    return (
        <div
            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium ${
                isConnected
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-red-50 text-red-700"
            }`}
        >

            <span
                className={`w-2 h-2 rounded-full ${
                    isConnected
                        ? "bg-emerald-500 animate-pulse"
                        : "bg-red-500"
                }`}
            />

            {isConnected
                ? "Live"
                : "Offline"}

        </div>
    );
}

export default LiveStatus;