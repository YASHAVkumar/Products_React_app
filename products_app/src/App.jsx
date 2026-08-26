import { Outlet } from "react-router-dom";
import Navbar from "./common/layout/Navbar";
import Sidebar from "./common/layout/Sidebar";
//import useProductSignalR from "./hooks/useProductSignalR";
import RealtimeNotification from "./common/components/RealtimeNotification";

function App() {
    //     const {
    //     connectionStatus
    // } = useProductSignalR();

    return (
        <div className="min-h-screen bg-gray-100">

            <Navbar/>
            <RealtimeNotification />
            <div className="flex">

                <Sidebar />

                <main className="flex-1 min-h-[calc(100vh-64px)]">
                    <Outlet />
                </main>

            </div>

        </div>
    );
}

export default App;