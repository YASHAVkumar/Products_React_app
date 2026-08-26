import api from "./axios";

export const getProducts = async () => {
    const response = await api.get("/Products");

    return response.data;
};

export const getProduct = async (id) => {
    const response = await api.get(`/Products/${id}`);

    return response.data;
};

export const createProduct = async (product) => {
    const formData = new FormData();

    formData.append("name", product.name);
    formData.append("date", product.date);
    formData.append("desc", product.desc);
    formData.append("price", product.price);
    formData.append("isActive", product.isActive);

    product.images.forEach((image) => {
        formData.append("images", image);
    });

    const response = await api.post(
        "/Products",
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;
};

export const updateProduct = async (product) => {
   
    const formData = new FormData();
    formData.append("id", product.id);
    formData.append("name", product.name);
    formData.append("date", product.date);
    formData.append("desc", product.desc);
    formData.append("price", product.price);
    formData.append("isActive", product.isActive);

    product.images.forEach((image) => {
        formData.append("images", image);
    });

    const response = await api.put(
        `/Products/${product.id}`,
        formData,
        {
            headers: {
                "Content-Type": "multipart/form-data"
            }
        }
    );

    return response.data;
};

export const deleteProduct = async (id) => {
    await api.delete(`/Products/${id}`);
};