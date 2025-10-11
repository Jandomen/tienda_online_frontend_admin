import React, { useState } from 'react';

const ADMIN_MATRICULA = '25650134';
const ADMIN_PASSWORD = '5453';
const SESSION_KEY = 'admin_session';

const Login: React.FC<{ onLogin: () => void }> = ({ onLogin }) => {
  const [matricula, setMatricula] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (matricula === ADMIN_MATRICULA && password === ADMIN_PASSWORD) {
      const expiry = new Date().getTime() + 24 * 60 * 60 * 1000; // 24 horas
      localStorage.setItem(SESSION_KEY, expiry.toString());
      onLogin();
    } else {
      setError('Matrícula o contraseña incorrecta');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header similar a AdminDashboard */}
      <header className="bg-blue-700 text-white p-6 shadow-md">
        <div className="max-w-7xl mx-auto flex items-center justify-center">
          <span className="text-2xl transition-transform duration-300 hover:scale-110">🛍️</span>
          <h1 className="text-3xl font-bold tracking-tight ml-3">JandoShop - Login Administrador</h1>
        </div>
      </header>

      {/* Main: formulario centrado */}
      <main className="flex-1 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-md flex flex-col gap-4"
        >
          <h2 className="text-2xl font-bold text-center mb-4">Ingrese sus credenciales</h2>

          <input
            type="text"
            placeholder="Matrícula"
            value={matricula}
            onChange={(e) => setMatricula(e.target.value)}
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-3 rounded focus:outline-none focus:ring-2 focus:ring-blue-600"
          />
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 transition-colors font-medium"
          >
            Entrar
          </button>
        </form>
      </main>

      {/* Footer similar a AdminDashboard */}
      <footer className="bg-gray-100 py-4 text-center text-gray-600 text-sm">
        <p>&copy; {new Date().getFullYear()} JandoShop. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default Login;
