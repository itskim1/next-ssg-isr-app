import Link from 'next/link';
import { IoSearchOutline } from 'react-icons/io5'; // Icono de búsqueda muy descriptivo

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      
      {/* Tarjeta con fondo oscuro sólido para que la información NO se vea transparente */}
      <div className="bg-slate-900 p-10 rounded-2xl border border-purple-500 border-opacity-40 max-w-md shadow-[0_20px_50px_rgba(147,51,234,0.15)]">
        
        {/* Círculo con Icono de Búsqueda / No encontrado */}
        <div className="w-20 h-20 bg-purple-950 text-purple-400 rounded-full flex items-center justify-center text-4xl mx-auto mb-6 border-4 border-purple-500 border-opacity-30 shadow-inner">
          <IoSearchOutline />
        </div>

        {/* Código de Estado Extragrande */}
        <span className="text-sm font-bold tracking-widest text-purple-400 uppercase bg-purple-500 bg-opacity-10 px-3 py-1 rounded-full">
          Error 404
        </span>

        <h2 className="text-3xl font-extrabold text-white mt-4 mb-3 tracking-tight">
          Pokémon No Encontrado
        </h2>
        
        <p className="text-gray-300 text-base mb-8 leading-relaxed font-medium">
          El recurso o la página que estás intentando buscar no existe en nuestra Pokédex, o ha sido movida temporalmente.
        </p>

        {/* Botón interactivo para regresar a la lista de forma segura */}
        <Link
          href="/pokemon"
          className="inline-flex w-full bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold py-3.5 px-6 rounded-xl transition duration-300 transform hover:scale-103 active:scale-97 shadow-lg text-lg items-center justify-center gap-2"
        >
          Regresar a la Pokédex
        </Link>
      </div>
    </div>
  );
}