import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useProduct } from "../../hooks/useProducts";
import {getImageUrl} from "../../app/imageUrl";
import DescriptionModal from "../../common/components/products/DescriptionModal";

function ProductDetailsPage() {
    const [selectedProduct, setSelectedProduct] = useState(null);
    const { id } = useParams();

    const {
        data: product,
        isLoading,
        isError
    } = useProduct(id);

    if (isLoading) {
        return (
            <div className="p-6">
                Loading product...
            </div>
        );
    }

    if (isError || !product) {
        return (
            <div className="p-6 text-red-600">
                Product not found.
            </div>
        );
    }


    return (
        <div className="p-6 max-w-6xl mx-auto">

            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-2xl font-bold">
                        {product.name}
                    </h1>

                    <p className="text-gray-500">
                        Product Details
                    </p>
                </div>

                <Link
                    to={`/products/${product.id}/edit`}
                    className="bg-blue-600 text-white px-5 py-2.5 rounded-lg"
                >
                    Edit Product
                </Link>

            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

                {/* Images */}

                <div>

                    <div className="grid grid-cols-2 gap-4">

                        {product.productImages?.map(image => (

                            <img
                                key={image.id}
                                src={getImageUrl(image.imageUrl)}
                                alt={product.name}
                                className="w-full h-64 object-cover rounded-xl border"
                            />

                        ))}

                    </div>

                </div>

                {/* Information */}

                <div className="bg-white border rounded-xl p-6">

                    <h2 className="text-xl font-semibold mb-6">
                        Product Information
                    </h2>

                    <div className="space-y-5">

                        <div>
                            <p className="text-sm text-gray-500">
                                Name
                            </p>

                            <p className="font-medium">
                                {product.name}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Price
                            </p>

                            <p className="text-xl font-bold">
                                ₹{product.price}
                            </p>
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Description
                            </p>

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
                        </div>

                        <div>
                            <p className="text-sm text-gray-500">
                                Status
                            </p>

                            <span
                                className={
                                    product.isActive
                                        ? "text-green-600"
                                        : "text-gray-500"
                                }
                            >
                                {product.isActive
                                    ? "Active"
                                    : "Inactive"}
                            </span>
                        </div>

                    </div>

                </div>

            </div>
           <DescriptionModal product={selectedProduct} isOpen={!!selectedProduct} onClose={() => setSelectedProduct(null)}/>
        </div>
    );
}

export default ProductDetailsPage;