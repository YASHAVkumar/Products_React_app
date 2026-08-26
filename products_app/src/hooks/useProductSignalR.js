import { useEffect, useState } from "react";
import { productConnection } from "../app/singnalR";

function useProductSignalR() {

    const [connectionStatus, setConnectionStatus] =
        useState("Disconnected");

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


        // Initial connection

        startConnection();


        // Connection is trying to reconnect

        productConnection.onreconnecting(() => {

            console.log("SignalR reconnecting...");

            setConnectionStatus("Reconnecting");

        });


        // Connection successfully restored

        productConnection.onreconnected(() => {

            console.log("SignalR reconnected");

            setConnectionStatus("Connected");

        });


        // Connection completely closed

        productConnection.onclose(() => {

            console.log("SignalR disconnected");

            setConnectionStatus("Disconnected");

        });


        return () => {

            // Remove handlers

            productConnection.onreconnecting(null);

            productConnection.onreconnected(null);

            productConnection.onclose(null);

        };

    }, []);


    return {
        connectionStatus
    };
}

export default useProductSignalR;