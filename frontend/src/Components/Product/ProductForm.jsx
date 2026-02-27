import React, { useEffect, useState } from "react";
import { createProduct } from "../../Services/ProductServices";
import { getCategories } from "../../Services/CategoryServices";
import { updateProduct } from "../../Services/ProductServices";

function ProductForm({ refresh, selectedProduct, setSelectedProduct }) {
    const [productName, setProductName] = useState("");
    const [categoryId, setCategoryId] = useState(0);
    const [price, setPrice] = useState("");
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        fetchCategories();
    }, []);

    const fetchCategories = async () => {
        const data = await getCategories();
        setCategories(data);
        // console.log(data);
    };

    useEffect(() => {
        if (selectedProduct) {
            setProductName(selectedProduct.productName);
            setCategoryId(Number(selectedProduct.categoryId));
            setPrice(selectedProduct.price || "");
        }
    }, [selectedProduct]);


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!productName || categoryId === 0) {
            alert("Product Name and Category are required");
            return;
        }

        try {
            if (selectedProduct) {
                await updateProduct(selectedProduct.productId, {
                    ProductName: productName,
                    CategoryId: categoryId,
                    Price: price || 0
                });
                setSelectedProduct(null);
            } else {
                await createProduct({
                    ProductName: productName,
                    CategoryId: categoryId,
                    Price: price || 0
                });
            }

            // Reset form
            setProductName("");
            setCategoryId("");
            setPrice("");

            refresh();

        } catch (error) {
            console.error("Error saving product:", error);
        }
    };

    return (
        <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Add Product</h2>

            <form onSubmit={handleSubmit} className="flex gap-4 flex-wrap">
                <input
                    type="text"
                    placeholder="Product Name"
                    value={productName}
                    onChange={(e) => setProductName(e.target.value)}
                    className="border px-4 py-2"
                />

                <select
                    value={categoryId}
                    onChange={(e) => setCategoryId(Number(e.target.value))}
                    className="border px-4 py-2"
                >
                    <option value={0}>Select Category</option>
                    {categories.map((cat) => (
                        <option key={cat.CategoryId} value={cat.CategoryId}>
                            {cat.CategoryName}
                        </option>
                    ))}
                </select>

                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    className="border px-4 py-2"
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2 rounded"
                >
                    {selectedProduct ? "Update" : "Add"}
                </button>
            </form>
        </div>
    );
}

export default ProductForm;