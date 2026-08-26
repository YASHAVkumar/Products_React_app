import React from "react";
import ReactDOM from "react-dom/client";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import App from "./App";
import ProductsPage from "./pages/products/ProductsPage";
import CreateProductPage from "./pages/products/CreateProductPage";
import ProductDetailsPage from "./pages/products/ProductDetailsPage";
import EditProductPage from "./pages/products/EditProductPage";
import "./index.css";
import {RealtimeProvider} from "./context/RealtimeContext";

const queryClient = new QueryClient();

ReactDOM.createRoot(
    document.getElementById("root")
).render(

    <React.StrictMode>

        <QueryClientProvider client={queryClient}>
            <RealtimeProvider>
                <BrowserRouter>

                    <Routes>

                        <Route
                            path="/"
                            element={<App />}
                        >

                            <Route
                                index
                                element={
                                    <Navigate
                                        to="/products"
                                        replace
                                    />
                                }
                            />

                            <Route
                                path="products"
                                element={<ProductsPage />}
                            />

                            <Route
                                path="products/create"
                                element={<CreateProductPage />}
                            />

                            <Route
                                path="products/:id"
                                element={<ProductDetailsPage />}
                            />

                            <Route
                                path="products/:id/edit"
                                element={<EditProductPage />}
                            />

                        </Route>

                    </Routes>

                </BrowserRouter>
            </RealtimeProvider>
            <ReactQueryDevtools initialIsOpen={false} />
        </QueryClientProvider>

    </React.StrictMode>
);