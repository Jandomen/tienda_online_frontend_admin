import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Product } from '../types';
import { FiX, FiEdit, FiTrash2, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

interface Props {
  setEditingProduct: React.Dispatch<React.SetStateAction<Product | null>>;
}

const ProductList: React.FC<Props> = ({ setEditingProduct }) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState('');
  const [activeImageIndex, setActiveImageIndex] = useState<{ [key: string]: number }>({});
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const fetchProducts = async () => {
    try {
      const response = await axios.get<Product[]>(`${process.env.REACT_APP_API_URL}/products`);
      setProducts(response.data);
    } catch (error) {
      console.error('Error al obtener productos:', error);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm('¿Seguro que quieres eliminar este producto?')) return;
    try {
      await axios.delete(`${process.env.REACT_APP_API_URL}/products/${id}`);
      setProducts(products.filter(p => p._id !== id));
      if (selectedProduct?._id === id) setSelectedProduct(null);
    } catch (error) {
      console.error('Error al eliminar producto:', error);
    }
  };

  const prevImage = (productId: string) => {
    setActiveImageIndex(prev => ({
      ...prev,
      [productId]: ((prev[productId] || 0) - 1 + (products.find(p => p._id === productId)?.images.length || 1)) % (products.find(p => p._id === productId)?.images.length || 1)
    }));
  };

  const nextImage = (productId: string) => {
    setActiveImageIndex(prev => ({
      ...prev,
      [productId]: ((prev[productId] || 0) + 1) % (products.find(p => p._id === productId)?.images.length || 1)
    }));
  };

  const openModal = (product: Product) => {
    setSelectedProduct(product);
    setActiveImageIndex(prev => ({ ...prev, [product._id!]: 0 }));
  };

  const closeModal = () => setSelectedProduct(null);

  // Filtrar productos según búsqueda
  const filteredProducts = search
    ? products.filter(p => p.name.toLowerCase().includes(search.toLowerCase()))
    : products;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-2xl font-bold mb-4 text-center">Lista de Productos</h2>

      {/* Buscador interno */}
      <div className="mb-6 flex justify-center">
        <input
          type="text"
          placeholder="🔍 Buscar por nombre..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full sm:w-1/2 lg:w-1/3 px-4 py-2 rounded-full text-gray-800 text-lg shadow-md focus:outline-none focus:ring-2 focus:ring-blue-400"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredProducts.length === 0 ? (
          <p className="text-center text-gray-500 col-span-full">No se encontraron productos</p>
        ) : (
          filteredProducts.map(product => {
            const currentIndex = activeImageIndex[product._id!] || 0;
            return (
              <div key={product._id} className="bg-white shadow-md rounded-lg overflow-hidden p-4 flex flex-col justify-between">
                <div className="relative">
                  <img
                    src={product.images[currentIndex] || '/placeholder.jpg'}
                    alt={`${product.name} - Imagen ${currentIndex + 1}`}
                    className="w-full h-40 object-cover rounded cursor-pointer"
                    onClick={() => openModal(product)}
                    onError={(e) => (e.currentTarget.src = '/placeholder.jpg')}
                  />
                  {product.images.length > 1 && (
                    <>
                      <button
                        onClick={() => prevImage(product._id!)}
                        className="absolute left-1 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full hover:bg-opacity-70"
                      >
                        <FiChevronLeft size={20} />
                      </button>
                      <button
                        onClick={() => nextImage(product._id!)}
                        className="absolute right-1 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-1 rounded-full hover:bg-opacity-70"
                      >
                        <FiChevronRight size={20} />
                      </button>
                    </>
                  )}
                </div>

                <h3 className="text-lg font-semibold mt-2">{product.name}</h3>
                <p className="text-gray-600 line-clamp-2">{product.description}</p>
                <p className="text-green-600 font-bold mt-2">{product.currency.toUpperCase()} {product.price.toFixed(2)}</p>
                <p className="text-gray-500">Stock: {product.stock}</p>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => setEditingProduct(product)}
                    className="flex-1 flex items-center justify-center gap-2 bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                  >
                    <FiEdit size={16} />
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(product._id!)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
                  >
                    <FiTrash2 size={16} />
                    Eliminar
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50">
          <div className="relative bg-white rounded-lg p-6 max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 text-gray-600 hover:text-gray-800"
            >
              <FiX size={24} />
            </button>

            <div className="flex flex-col md:flex-row gap-6">
              {/* Carrusel */}
              <div className="relative md:w-1/2">
                <img
                  src={selectedProduct.images[activeImageIndex[selectedProduct._id!] || 0] || '/placeholder.jpg'}
                  alt={selectedProduct.name}
                  className="w-full h-[50vh] object-contain rounded"
                  onError={(e) => (e.currentTarget.src = '/placeholder.jpg')}
                />
                {selectedProduct.images.length > 1 && (
                  <>
                    <button
                      onClick={() => prevImage(selectedProduct._id!)}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                    >
                      <FiChevronLeft size={20} />
                    </button>
                    <button
                      onClick={() => nextImage(selectedProduct._id!)}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70"
                    >
                      <FiChevronRight size={20} />
                    </button>
                  </>
                )}
                <p className="text-center text-gray-600 mt-2">
                  {`${(activeImageIndex[selectedProduct._id!] || 0) + 1} de ${selectedProduct.images.length}`}
                </p>
              </div>

              {/* Información */}
              <div className="md:w-1/2 flex flex-col justify-between">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-2">{selectedProduct.name}</h2>
                  <p className="text-gray-600 mb-4">{selectedProduct.description}</p>
                  <p className="text-green-600 font-bold text-lg mb-2">
                    {selectedProduct.currency.toUpperCase()} {selectedProduct.price.toFixed(2)}
                  </p>
                  <p className="text-gray-500 mb-4">Stock: {selectedProduct.stock}</p>
                </div>

                <div className="flex gap-2 mt-4">
                  <button
                    onClick={() => {
                      setEditingProduct(selectedProduct);
                      closeModal();
                    }}
                    className="flex-1 flex items-center justify-center gap-2 bg-yellow-500 text-white px-3 py-2 rounded hover:bg-yellow-600"
                  >
                    <FiEdit size={16} />
                    Editar
                  </button>
                  <button
                    onClick={() => handleDelete(selectedProduct._id!)}
                    className="flex-1 flex items-center justify-center gap-2 bg-red-600 text-white px-3 py-2 rounded hover:bg-red-700"
                  >
                    <FiTrash2 size={16} />
                    Eliminar
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductList;
