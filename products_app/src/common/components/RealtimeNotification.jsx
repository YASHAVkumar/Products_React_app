import { useEffect, useState } from "react";
import { useRealtime } from "../../context/RealtimeContext";

function RealtimeNotification() {

    const { lastEvent } = useRealtime();

    const [visible, setVisible] = useState(false);


    useEffect(() => {

        if (!lastEvent) {
            return;
        }

        setVisible(true);


        const timer = setTimeout(() => {

            setVisible(false);

        }, 4000);


        return () => clearTimeout(timer);

    }, [lastEvent]);


    if (!lastEvent || !visible) {
        return null;
    }


    const config = {

        created: {
            title: "Product created",
            message: "A new product was added.",
            icon: "✓",
            style: "bg-emerald-50 border-emerald-200 text-emerald-700"
        },

        updated: {
            title: "Product updated",
            message: "A product was updated.",
            icon: "↻",
            style: "bg-blue-50 border-blue-200 text-blue-700"
        },

        deleted: {
            title: "Product deleted",
            message: "A product was removed.",
            icon: "✓",
            style: "bg-red-50 border-red-200 text-red-700"
        }

    }[lastEvent.type];


    return (
        <div
            className="
                fixed
                top-20
                right-6
                z-50
                animate-[slideIn_0.3s_ease-out]
            "
        >

            <div
                className={`
                    flex
                    items-start
                    gap-3
                    w-80
                    px-4
                    py-3
                    rounded-xl
                    border
                    shadow-lg
                    ${config.style}
                `}
            >

                <div
                    className="
                        w-8
                        h-8
                        shrink-0
                        rounded-full
                        bg-white/70
                        flex
                        items-center
                        justify-center
                        font-bold
                    "
                >
                    {config.icon}
                </div>


                <div>

                    <p className="text-sm font-semibold">
                        {config.title}
                    </p>

                    <p className="text-xs mt-0.5 opacity-80">
                        {config.message}
                    </p>

                </div>

            </div>

        </div>
    );
}

export default RealtimeNotification;