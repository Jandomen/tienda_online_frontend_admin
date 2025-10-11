import React, { useState } from 'react';
import ProductForm from '../components/ProductForm';
import ProductList from '../components/ProductList';
import { Product } from '../types';

const AdminDashboard: React.FC = () => {
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <header className="bg-blue-700 text-white p-6 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <span className="text-2xl transition-transform duration-300 hover:scale-110">🛍️</span>
            <h1 className="text-3xl font-bold tracking-tight">JandoShop - Panel de Administración</h1>
          </div>
          <nav>
            <button
              className="text-white hover:bg-blue-800 px-4 py-2 rounded-md transition-colors duration-200"
              onClick={() => setEditingProduct(null)}
              aria-label="Cancelar edición de producto"
            >
              Nuevo Producto
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-1 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto space-y-8">
          <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">
              {editingProduct ? 'Editar Producto' : 'Agregar Nuevo Producto'}
            </h2>
            <ProductForm
              editingProduct={editingProduct}
              setEditingProduct={setEditingProduct}
            />
          </section>

          <section className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <h2 className="text-xl font-semibold text-gray-800 mb-4">Lista de Productos</h2>
            <ProductList setEditingProduct={setEditingProduct} />
          </section>
        </div>
      </main>

      <footer className="bg-gray-100 py-4 text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} JandoShop. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default AdminDashboard;