import { createContext, useContext, useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import { productConnection } from "../app/singnalR";

const RealtimeContext = createContext(null);

export function RealtimeProvider({ children }) {

    const queryClient = useQueryClient();

    const [connectionStatus, setConnectionStatus] =
        useState("Disconnected");

    const [lastEvent, setLastEvent] = useState(null);

    useEffect(() => {

        const startConnection = async () => {

            try {

                if (
                    productConnection.state === "Disconnected"
                ) {

                    setConnectionStatus("Connecting");

                    await productConnection.start();

                    setConnectionStatus("Connected");

                    console.log("SignalR connected");
                }

            } catch (error) {

                setConnectionStatus("Disconnected");

                console.error(
                    "SignalR connection failed:",
                    error
                );
            }
        };


        startConnection();


        // -----------------------------
        // Connection events
        // -----------------------------

        productConnection.onreconnecting(() => {

            setConnectionStatus("Reconnecting");

        });


        productConnection.onreconnected(() => {

            setConnectionStatus("Connected");

            // Refresh data after reconnect

            queryClient.invalidateQueries({
                queryKey: ["products"]
            });

        });


        productConnection.onclose(() => {

            setConnectionStatus("Disconnected");

        });


        // -----------------------------
        // Product Created
        // -----------------------------

        const handleProductCreated = (data) => {

            console.log(
                "Product created:",
                data
            );

            setLastEvent({
                type: "created",
                productId: data?.productId,
                timestamp: Date.now()
            });


            queryClient.invalidateQueries({
                queryKey: ["products"]
            });

        };


        // -----------------------------
        // Product Updated
        // -----------------------------

        const handleProductUpdated = (data) => {

            console.log(
                "Product updated:",
                data
            );

            setLastEvent({
                type: "updated",
                productId: data?.productId,
                timestamp: Date.now()
            });


            queryClient.invalidateQueries({
                queryKey: ["products"]
            });


            if (data?.productId) {

                queryClient.invalidateQueries({
                    queryKey: [
                        "product",
                        data.productId
                    ]
                });

            }

        };


        // -----------------------------
        // Product Deleted
        // -----------------------------

        const handleProductDeleted = (data) => {

            console.log(
                "Product deleted:",
                data
            );

            setLastEvent({
                type: "deleted",
                productId: data?.productId,
                timestamp: Date.now()
            });


            queryClient.invalidateQueries({
                queryKey: ["products"]
            });

        };


        productConnection.on(
            "ProductCreated",
            handleProductCreated
        );

        productConnection.on(
            "ProductUpdated",
            handleProductUpdated
        );

        productConnection.on(
            "ProductDeleted",
            handleProductDeleted
        );


        return () => {

            productConnection.off(
                "ProductCreated",
                handleProductCreated
            );

            productConnection.off(
                "ProductUpdated",
                handleProductUpdated
            );

            productConnection.off(
                "ProductDeleted",
                handleProductDeleted
            );

        };

    }, [queryClient]);


    return (
        <RealtimeContext.Provider
            value={{
                connectionStatus,
                lastEvent
            }}
        >
            {children}
        </RealtimeContext.Provider>
    );
}


export function useRealtime() {

    return useContext(RealtimeContext);

}