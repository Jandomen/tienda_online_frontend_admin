import React, { useState, useEffect, ChangeEvent } from 'react';
import axios from 'axios';
import { Product } from '../types';
import { FiUploadCloud, FiTrash2} from 'react-icons/fi';



interface Props {
  editingProduct: Product | null;
  setEditingProduct: React.Dispatch<React.SetStateAction<Product | null>>;
}

const ProductForm: React.FC<Props> = ({ editingProduct, setEditingProduct }) => {
  const [formData, setFormData] = useState<Product>({
    name: '',
    description: '',
    price: 0,
    images: [],
    stock: 0,
    currency: 'usd',
  });
  const [files, setFiles] = useState<File[]>([]);
  const [previewImages, setPreviewImages] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (editingProduct) {
      setFormData(editingProduct);
      setPreviewImages(editingProduct.images || []);
      setFiles([]);
    }
  }, [editingProduct]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'price' || name === 'stock' ? Number(value) : value,
    }));
  };

  const handleSelectChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleImageChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const selectedFiles = Array.from(e.target.files);
    if (files.length + selectedFiles.length > 10) {
      alert('Máximo 10 imágenes permitidas');
      return;
    }
    setFiles(prev => [...prev, ...selectedFiles]);
    const urls = selectedFiles.map(file => URL.createObjectURL(file));
    setPreviewImages(prev => [...prev, ...urls]);
  };

  const removeImage = (index: number) => {
    setFiles(prev => prev.filter((_, i) => i !== index));
    setPreviewImages(prev => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formToSend = new FormData();
      formToSend.append('name', formData.name);
      formToSend.append('description', formData.description);
      formToSend.append('price', formData.price.toString());
      formToSend.append('stock', formData.stock.toString());
      formToSend.append('currency', formData.currency);
      files.forEach(file => formToSend.append('images', file));

      const formDataDebug: { [key: string]: any } = {
        name: formToSend.get('name'),
        description: formToSend.get('description'),
        price: formToSend.get('price'),
        stock: formToSend.get('stock'),
        currency: formToSend.get('currency'),
        images: formToSend.getAll('images'),
      };
      console.log('FormData enviado:', formDataDebug);

      const url = editingProduct
        ? `${process.env.REACT_APP_API_URL}/products/${editingProduct._id}`
        : `${process.env.REACT_APP_API_URL}/products`;

      const method = editingProduct ? axios.put : axios.post;
      const response = await method(url, formToSend, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      alert(editingProduct ? 'Producto actualizado' : 'Producto creado');
      console.log('Respuesta:', response.data);

      setFormData({ name: '', description: '', price: 0, images: [], stock: 0, currency: 'usd' });
      setFiles([]);
      setPreviewImages([]);
      setEditingProduct(null);
    } catch (error: any) {
      console.error('Error al guardar producto:', error);
      const message = error.response?.data?.message || error.message;
      alert(`Error al guardar producto: ${message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto p-6 bg-white shadow-md rounded-lg">
      <h2 className="text-2xl font-bold mb-6 text-center">
        {editingProduct ? 'Editar Producto' : 'Crear Producto'}
      </h2>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Nombre</label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="mt-1 block w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Descripción</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          className="mt-1 block w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          rows={3}
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Precio</label>
        <input
          type="number"
          name="price"
          value={formData.price}
          onChange={handleChange}
          className="mt-1 block w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          step="0.01"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Stock</label>
        <input
          type="number"
          name="stock"
          value={formData.stock}
          onChange={handleChange}
          className="mt-1 block w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        />
      </div>

      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700">Moneda</label>
        <select
          name="currency"
          value={formData.currency}
          onChange={handleSelectChange}
          className="mt-1 block w-full p-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
          required
        >
          <option value="usd">USD - Dólar Estadounidense</option>
          <option value="eur">EUR - Euro</option>
          <option value="cop">COP - Peso Colombiano</option>
          <option value="mxn">MXN - Peso Mexicano</option>
          <option value="ars">ARS - Peso Argentino</option>
          <option value="cny">CNY - Yuan Chino</option>
          <option value="jpy">JPY - Yen Japonés</option>
          <option value="gbp">GBP - Libra Esterlina</option>
          <option value="krw">KRW - Won Surcoreano</option>
        </select>
      </div>

      <div className="mb-4">
        <label
          htmlFor="file-upload"
          className="flex items-center justify-center gap-2 text-sm font-medium text-gray-700 bg-blue-50 hover:bg-blue-100 border border-blue-200 rounded-md p-3 cursor-pointer transition-colors w-full"
        >
          <FiUploadCloud size={16} />
          Agregar Imágenes (máx. 10)
        </label>
        <input
          id="file-upload"
          type="file"
          name="images"
          multiple
          onChange={handleImageChange}
          className="hidden"
          accept="image/*"
        />
        {previewImages.length > 0 && (
          <div className="mt-4">
            <p className="text-sm text-gray-600 mb-2">Imágenes seleccionadas:</p>
            <div className="flex flex-wrap gap-2">
              {previewImages.map((img, index) => (
                <div key={index} className="relative group">
                  <img
                    src={img}
                    alt={`Preview ${index + 1}`}
                    className="w-20 h-20 object-cover rounded-md border shadow-sm"
                  />
                  <button
                    type="button"
                    onClick={() => removeImage(index)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                    title="Eliminar imagen"
                  >
                    <FiTrash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
        {files.length > 0 && (
          <p className="text-xs text-gray-500 mt-1">{files.length} archivo(s) seleccionado(s)</p>
        )}
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full bg-blue-600 text-white p-2 rounded-md hover:bg-blue-700 transition-colors disabled:bg-gray-400"
      >
        {loading ? 'Guardando...' : editingProduct ? 'Actualizar' : 'Crear'}
      </button>
    </form>
  );
};

export default ProductForm;