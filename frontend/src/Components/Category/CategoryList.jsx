import React, { useState, useEffect } from 'react';
import { getCategories, deleteCategory } from '../../Services/CategoryServices';
import CategoryForm from './CategoryForm';

function CategoryList() {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  const handleDelete = async (id) => {
    await deleteCategory(id);
    fetchCategories();
  };

  console.log("categories", categories);


  return (
    <div className='absolute top-24 left-60 w-9/12'>
      <CategoryForm
        refresh={fetchCategories}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />
      <h2 className='text-4xl font-bold my-4'>Category List</h2>
      {/* <table className='border-2 border-black w-6/12 px-4 py-2'>
        <thead>
          <tr className='flex justify-around align-center relative'>
            <th>ID</th>
            <th>Name</th>
            <th>Actions</th>
          </tr>
        </thead> */}
      
        {/* <tbody>
          {categories.map((category) => (
            <tr key={category.CategoryId}>
              <td>{category.CategoryId}</td>
              <td>{category.CategoryName}</td>
              <td>
                <button
                  onClick={() => setSelectedCategory(category)}
                  className="bg-yellow-500 text-white px-3 py-1"
                >
                  Edit
                </button>
                <button
                  color="secondary"
                  onClick={() => handleDelete(category.CategoryId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody> */}
        <table className="w-8/12 border-2 border-black border-collapse mt-4">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-black px-4 py-2 text-left w-1/6">
              ID
            </th>
            <th className="border border-black px-4 py-2 text-left w-3/6">
              Name
            </th>
            <th className="border border-black px-4 py-2 text-center w-2/6">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          {categories.map((category) => (
            <tr key={category.CategoryId}>
              <td className="border px-4 py-2">{category.CategoryId}</td>
              <td className="border px-4 py-2">{category.CategoryName}</td>
              <td className="border px-4 py-2 space-x-2">
                <button
                  onClick={() => setSelectedCategory(category)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                >
                  Edit
                </button>

                <button
                  onClick={() => handleDelete(category.CategoryId)}
                  className="bg-red-500 text-white px-3 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CategoryList;
