import { useState } from "react";
import { createCategory, updateCategory } from "../../Services/CategoryServices";
import { useEffect } from "react";

function CategoryForm({ refresh, selectedCategory, setSelectedCategory }) {
    const [categoryName, setCategoryName] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!categoryName.trim()) {
            alert("Category name is required");
            return;
        }

        try {
            if (selectedCategory) {
                await updateCategory(selectedCategory.categoryId, {
                    CategoryName: categoryName
                });
                setSelectedCategory(null);
            } else {
                await createCategory({ CategoryName: categoryName });
            }
            setCategoryName("");
            refresh(); // reload list
        } catch (error) {
            console.error("Error creating category:", error);
        }
    };

    useEffect(() => {
        if (selectedCategory) {
            setCategoryName(selectedCategory.categoryName);
        }
    }, [selectedCategory]);

    return (
        <div className="mb-6">
            <h2 className="text-2xl font-bold mb-3">Add Category</h2>

            <form onSubmit={handleSubmit} className="flex gap-4">
                <input
                    type="text"
                    placeholder="Enter Category Name"
                    value={categoryName}
                    onChange={(e) => setCategoryName(e.target.value)}
                    className="border px-4 py-2"
                />

                <button
                    type="submit"
                    className="bg-blue-500 text-white px-4 py-2"
                >
                    {selectedCategory ? "Update" : "Add"}
                </button>
            </form>
        </div>
    );
}

export default CategoryForm;