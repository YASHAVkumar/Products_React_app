import { Link } from "react-router-dom";
import { useProducts } from "../../hooks/useProducts";
import ProductTable from "../../common/components/products/ProductTable";

function ProductsPage() {

    const {
        data: products = [],
        isLoading,
        isError
    } = useProducts();

    if (isLoading) {
        return (
            <div className="p-6">
                Loading products...
            </div>
        );
    }

    if (isError) {
        return (
            <div className="p-6 text-red-600">
                Failed to load products.
            </div>
        );
    }

    return (
        <div className="p-6">
            <div className="flex justify-between items-center mb-6">

                <div>
                    <h1 className="text-2xl font-bold text-gray-800">
                        Products
                    </h1>

                    <p className="text-gray-500 mt-1">
                        Manage your products and inventory.
                    </p>
                </div>

                <Link
                    to="/products/create"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-lg font-medium"
                >
                    + Add Product
                </Link>

            </div>
           
            <ProductTable products={products} />

        </div>
    );
}

export default ProductsPage;