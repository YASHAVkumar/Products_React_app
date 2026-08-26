function DescriptionModal({
    product,
    isOpen,
    onClose
}) {

    if (!isOpen || !product) {
        return null;
    }

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
        >

            {/* Overlay */}

            <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />


            {/* Modal */}

            <div
                onClick={(e) => e.stopPropagation()}
                className="relative w-full max-w-2xl max-h-[80vh] bg-white rounded-2xl shadow-2xl overflow-hidden"
            >

                {/* Header */}

                <div className="flex items-center justify-between px-6 py-5 border-b border-gray-200">

                    <div>

                        <h2 className="text-lg font-semibold text-gray-900">
                            Product Description
                        </h2>

                        <p className="text-sm text-gray-500 mt-1">
                            {product.name}
                        </p>

                    </div>


                    <button
                        onClick={onClose}
                        className="w-9 h-9 flex items-center justify-center rounded-lg text-gray-500 hover:bg-gray-100 hover:text-gray-800 transition"
                    >
                        ✕
                    </button>

                </div>


                {/* Content */}

                <div className="px-6 py-6 overflow-y-auto max-h-[55vh]">

                    <h3 className="text-sm font-semibold text-gray-700 mb-3">
                        Description
                    </h3>

                    <div className="text-sm leading-7 text-gray-600 whitespace-pre-wrap">
                        {product.desc || "No description available."}
                    </div>

                </div>


                {/* Footer */}

                <div className="flex justify-end px-6 py-4 border-t border-gray-200 bg-gray-50">

                    <button
                        onClick={onClose}
                        className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-200 rounded-lg hover:bg-gray-100 transition"
                    >
                        Close
                    </button>

                </div>

            </div>

        </div>
    );
}

export default DescriptionModal;