import { useState, useEffect } from 'react';
import { getPaginatedProducts, deleteProduct } from '../../Services/ProductServices';
import ProductForm from './ProductForm';

function ProductList() {
  const [products, setProducts] = useState([]);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [totalCount, setTotalCount] = useState(0);

  const totalPages = Math.ceil(totalCount / pageSize);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    fetchProducts(page + 1, pageSize);
  }, [page, pageSize]);

  const fetchProducts = async (page, pageSize) => {
    const data = await getPaginatedProducts(page, pageSize);
    setProducts(data.products);
    setTotalCount(data.totalCount);
  };

  const handleDelete = async (id) => {
    await deleteProduct(id);
    fetchProducts(page + 1, pageSize);
  };


  return (
    <div className='absolute top-24 left-60 w-9/12'>
      <ProductForm
        refresh={() => fetchProducts(page + 1, pageSize)}
        selectedProduct={selectedProduct}
        setSelectedProduct={setSelectedProduct}
      />
      <h2 className='text-4xl font-bold'>Product List</h2>
      <table className='border-collapse border-2 border-black w-full px-4 py-2'>
        <thead>
          <tr className='bg-gray-200'>
            <th className='border border-black px-2 py-1'>Category ID</th>
            <th className='border border-black px-2 py-1'>Category Name</th>
            <th className='border border-black px-2 py-1'>Product ID</th>
            <th className='border border-black px-2 py-1'>Product Name</th>
            <th className='border border-black px-2 py-1'>Actions</th>
          </tr>
        </thead>
        <tbody>
          {console.log("prodct list ", products)}
          {products.map((product) => (
            <tr key={product.productId} className='hover:bg-gray-100'>
              <td className='border border-black px-2 py-1'>{product.categoryId}</td>
              <td className='border border-black px-2 py-1'>{product.categoryName}</td>
              <td className='border border-black px-2 py-1'>{product.productId}</td>
              <td className='border border-black px-2 py-1'>{product.productName}</td>
              <td className='border border-black px-2 py-1'>
                <button
                  className="bg-yellow-500 text-white px-3 py-1 rounded"
                  onClick={() => setSelectedProduct(product)}
                >
                  Edit
                </button>
                <button
                  className='bg-red-500 text-white px-3 py-1 rounded hover:bg-red-700'
                  onClick={() => handleDelete(product.productId)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex gap-2 mt-4">

        {/* Previous Button */}
        <button
          disabled={page === 0}
          onClick={() => setPage(page - 1)}
          className="px-3 py-1 border"
        >
          Prev
        </button>

        {/* Page Numbers */}
        {[...Array(totalPages)].map((_, index) => (
          <button
            key={index}
            onClick={() => setPage(index)}
            className={`px-3 py-1 border ${page === index ? "bg-blue-500 text-white" : ""
              }`}
          >
            {index + 1}
          </button>
        ))}

        {/* Next Button */}
        <button
          disabled={page === totalPages - 1}
          onClick={() => setPage(page + 1)}
          className="px-3 py-1 border"
        >
          Next
        </button>

      </div>
    </div>

  );
}

export default ProductList;
