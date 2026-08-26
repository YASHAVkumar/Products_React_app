import { useState } from "react";

function ProductForm({
    initialData,
    onSubmit,
    loading,
    submitText = "Create Product"
}) {

    const [name, setName] = useState(
        initialData?.name || ""
    );

    const [date, setDate] = useState(
        initialData?.date
            ? initialData.date.substring(0, 10)
            : ""
    );

    const [desc, setDesc] = useState(
        initialData?.desc || ""
    );

    const [price, setPrice] = useState(
        initialData?.price || ""
    );

    const [isActive, setIsActive] = useState(
        initialData?.isActive ?? true
    );

    const [images, setImages] = useState([]);

    const [previews, setPreviews] = useState([]);

    const handleImages = (event) => {

        const files = Array.from(event.target.files);

        setImages(files);

        const previewUrls = files.map(file =>
            URL.createObjectURL(file)
        );

        setPreviews(previewUrls);
    };

    const removeImage = (index) => {

        const newImages = images.filter(
            (_, i) => i !== index
        );

        const newPreviews = previews.filter(
            (_, i) => i !== index
        );

        setImages(newImages);
        setPreviews(newPreviews);
    };

    const handleSubmit = (event) => {

        event.preventDefault();

        onSubmit({
            name,
            date,
            desc,
            price,
            isActive,
            images
        });
    };

    return (
        <form
            onSubmit={handleSubmit}
            className="bg-white rounded-xl border shadow-sm p-6"
        >

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Name */}

                <div className="md:col-span-2">

                    <label className="block text-sm font-medium mb-2">
                        Product Name
                    </label>

                    <input
                        value={name}
                        onChange={e => setName(e.target.value)}
                        required
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter product name"
                    />

                </div>

                {/* Description */}

                <div className="md:col-span-2">

                    <label className="block text-sm font-medium mb-2">
                        Description
                    </label>

                    <textarea
                        value={desc}
                        onChange={e => setDesc(e.target.value)}
                        rows="4"
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="Enter product description"
                    />

                </div>

                {/* Price */}

                <div>

                    <label className="block text-sm font-medium mb-2">
                        Price
                    </label>

                    <input
                        type="number"
                        value={price}
                        onChange={e => setPrice(e.target.value)}
                        required
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                        placeholder="999"
                    />

                </div>

                {/* Date */}

                <div>

                    <label className="block text-sm font-medium mb-2">
                        Date
                    </label>

                    <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        required
                        className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />

                </div>

                {/* Active */}

                <div className="md:col-span-2">

                    <label className="flex items-center gap-3 cursor-pointer">

                        <input
                            type="checkbox"
                            checked={isActive}
                            onChange={e =>
                                setIsActive(e.target.checked)
                            }
                            className="w-5 h-5"
                        />

                        <span className="font-medium">
                            Product is active
                        </span>

                    </label>

                </div>

                {/* Images */}

                <div className="md:col-span-2">

                    <label className="block text-sm font-medium mb-2">
                        Product Images
                    </label>

                    <input
                        type="file"
                        multiple
                        accept="image/*"
                        onChange={handleImages}
                        className="block w-full text-sm border rounded-lg p-3"
                    />

                    {/* Preview */}

                    {previews.length > 0 && (

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-5">

                            {previews.map((preview, index) => (

                                <div
                                    key={preview}
                                    className="relative"
                                >

                                    <img
                                        src={preview}
                                        className="w-full h-32 object-cover rounded-lg border"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeImage(index)
                                        }
                                        className="absolute top-2 right-2 w-7 h-7 bg-red-600 text-white rounded-full"
                                    >
                                        ×
                                    </button>

                                </div>

                            ))}

                        </div>

                    )}

                </div>

            </div>

            <div className="flex justify-end mt-8">

                <button
                    type="submit"
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white px-6 py-3 rounded-lg font-medium"
                >
                    {loading
                        ? "Saving..."
                        : submitText}
                </button>

            </div>

        </form>
    );
}

export default ProductForm;