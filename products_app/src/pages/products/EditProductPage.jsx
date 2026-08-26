import { useNavigate, useParams } from "react-router-dom";
import ProductForm from "../../common/components/products/ProductForm";
import {
    useProduct,
    useUpdateProduct
} from "../../hooks/useProducts";

function EditProductPage() {

    const { id } = useParams();

    const navigate = useNavigate();

    const {
        data: product,
        isLoading
    } = useProduct(id);

    const mutation = useUpdateProduct();

    if (isLoading) {
        return (
            <div className="p-6">
                Loading...
            </div>
        );
    }

    const handleSubmit = (updatedProduct) => {

        mutation.mutate(
            {
                id: Number(id),
                name: updatedProduct.name,
                date: updatedProduct.date,
                desc: updatedProduct.desc,
                price: Number(updatedProduct.price),
                isActive: updatedProduct.isActive,
                images:updatedProduct.images
            },
            {
                onSuccess: () => {
                    navigate(`/products/${id}`);
                }
            }
        );
    };

    return (
        <div className="p-6 max-w-5xl mx-auto">

            <h1 className="text-2xl font-bold mb-6">
                Edit Product
            </h1>

            <ProductForm
                initialData={product}
                onSubmit={handleSubmit}
                loading={mutation.isPending}
                submitText="Update Product"
            />

        </div>
    );
}

export default EditProductPage;