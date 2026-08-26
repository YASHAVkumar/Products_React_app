import { useState,useEffect} from "react";
import { Link } from "react-router-dom";
import { useDeleteProduct } from "../../../hooks/useProducts";
import { getImageUrl } from "../../../app/imageUrl";
import DescriptionModal from "./DescriptionModal";
import { useRealtime } from "../../../context/RealtimeContext";

function ProductTable({ products }) {
    const { lastEvent } = useRealtime();

    const updatedProductId = lastEvent?.productId;
    const [animatedProductId, setAnimatedProductId] =
    useState(null);
    useEffect(() => {

    if (!lastEvent?.productId) {
        return;
    }

    setAnimatedProductId(
        lastEvent.productId
    );


    const timer = setTimeout(() => {

        setAnimatedProductId(null);

    }, 1500);


    return () => clearTimeout(timer);

}, [lastEvent]);
    
    const deleteMutation = useDeleteProduct();

    const handleDelete = (id) => {

        const confirmed = window.confirm(
            "Are you sure you want to delete this product?"
        );

        if (!confirmed) {
            return;
        }

        deleteMutation.mutate(id);
    };

    const formatPrice = (price) => {
        return new Intl.NumberFormat("en-IN", {
            style: "currency",
            currency: "INR",
            maximumFractionDigits: 0
        }).format(price);
    };

    const formatDate = (date) => {
        return new Date(date).toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
    };
    
    const [selectedProduct, setSelectedProduct] = useState(null);

    return (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">

            {/* Table Header */}

            <div className="hidden lg:grid grid-cols-[minmax(300px,2fr)_120px_140px_120px_150px] items-center px-6 py-4 bg-gray-50 border-b border-gray-200">

                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Product
                </div>

                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Price
                </div>

                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Date
                </div>

                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Status
                </div>

                <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider text-right">
                    Actions
                </div>

            </div>


            {/* Products */}

            <div>

                {products.length === 0 ? (

                    <div className="py-16 text-center">

                        <div className="text-4xl mb-3">
                            📦
                        </div>

                        <h3 className="font-semibold text-gray-800">
                            No products found
                        </h3>

                        <p className="text-sm text-gray-500 mt-1">
                            Start by adding your first product.
                        </p>

                    </div>

                ) : (

                    products.map((product) => {

                        const firstImage =
                            product.productImages?.[0]?.imageUrl;

                        return (

                                <div
                                    key={product.id}
                                    className={`
                                        group
                                        border-b
                                        border-gray-100
                                        last:border-b-0
                                        transition-all
                                        duration-500

                                        ${
                                            animatedProductId === product.id
                                                ? "bg-blue-50 ring-1 ring-inset ring-blue-200"
                                                : "hover:bg-gray-50/70"
                                        }
                                    `}
                                >

                                <div className="grid grid-cols-1 lg:grid-cols-[minmax(300px,2fr)_120px_140px_120px_150px] items-center gap-4 px-6 py-4">

                                    {/* Product */}

                                    <div className="flex items-center gap-4 min-w-0">

                                        <div className="w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-gray-100 border border-gray-200">

                                            {firstImage ? (

                                                <img
                                                    src={getImageUrl(firstImage)}
                                                    alt={product.name}
                                                    className="w-full h-full object-cover"
                                                />

                                            ) : (

                                                <div className="w-full h-full flex items-center justify-center text-xs text-gray-400">
                                                    No image
                                                </div>

                                            )}

                                        </div>


                                        <div className="min-w-0">

                                            <Link
                                                to={`/products/${product.id}`}
                                                className="font-semibold text-gray-900 hover:text-blue-600 transition truncate block"
                                            >
                                                {product.name}
                                            </Link>

                                            <div className="mt-1 max-w-112.5">

                                                <p className="text-sm text-gray-500 truncate">
                                                    {product.desc || "No description"}
                                                </p>

                                                {product.desc && product.desc.length > 80 && (
                                                    <button
                                                        onClick={() => setSelectedProduct(product)}
                                                        className="text-xs font-medium text-blue-600 hover:text-blue-700 mt-1"
                                                    >
                                                        Show more
                                                    </button>
                                                )}

                                            </div>

                                            <p className="text-xs text-gray-400 mt-1">
                                                Product #{product.id}
                                            </p>

                                        </div>

                                    </div>


                                    {/* Price */}

                                    <div className="text-sm font-semibold text-gray-900">

                                        {formatPrice(product.price)}

                                    </div>


                                    {/* Date */}

                                    <div className="text-sm text-gray-500">

                                        {formatDate(product.date)}

                                    </div>


                                    {/* Status */}

                                    <div>

                                        {product.isActive ? (

                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-50 text-emerald-700">

                                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />

                                                Active

                                            </span>

                                        ) : (

                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-600">

                                                <span className="w-1.5 h-1.5 rounded-full bg-gray-400" />

                                                Inactive

                                            </span>

                                        )}

                                    </div>


                                    {/* Actions */}

                                    <div className="flex justify-end gap-2">

                                        <Link
                                            to={`/products/${product.id}`}
                                            className="px-3 py-2 text-sm font-medium text-gray-600 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 hover:text-gray-900 transition"
                                        >
                                            View
                                        </Link>

                                        <Link
                                            to={`/products/${product.id}/edit`}
                                            className="px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition"
                                        >
                                            Edit
                                        </Link>

                                        <button
                                            onClick={() =>
                                                handleDelete(product.id)
                                            }
                                            disabled={deleteMutation.isPending}
                                            className="px-3 py-2 text-sm font-medium text-red-600 bg-red-50 rounded-lg hover:bg-red-100 disabled:opacity-50 transition"
                                        >
                                            Delete
                                        </button>

                                    </div>

                                </div>

                            </div>

                        );

                    })

                )}

            </div>
            <DescriptionModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)}/>
        </div>       
    );
}

export default ProductTable;