import { useNavigate } from "react-router-dom";
import ProductForm from "../../common/components/products/ProductForm";
import { useCreateProduct } from "../../hooks/useProducts";

function CreateProductPage() {

    const navigate = useNavigate();

    const mutation = useCreateProduct();

    const handleSubmit = (product) => {

        mutation.mutate(product, {
            onSuccess: () => {
                navigate("/products");
            }
        });
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">

            <div className="mb-6">

                <h1 className="text-2xl font-bold">
                    Create Product
                </h1>

                <p className="text-gray-500">
                    Add a new product to your inventory.
                </p>

            </div>

            <ProductForm
                onSubmit={handleSubmit}
                loading={mutation.isPending}
            />

        </div>
    );
}

export default CreateProductPage;