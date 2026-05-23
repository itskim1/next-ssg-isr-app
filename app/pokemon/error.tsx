'use client'; // ¡Obligatorio! Los componentes de error de Next.js deben ser Client Components

import { useEffect } from 'react';
import { IoAlertCircle } from "react-icons/io5"; // Icono corregido que sí existe

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function PokemonError({ error, reset }: ErrorProps) {
  useEffect(() => {
    console.error("Detalle del error capturado:", error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center text-center px-4">
      
      {/* Contenedor principal con fondo oscuro sólido y borde rojo opaco para perfecta lectura */}
      <div className="bg-slate-900 p-10 rounded-2xl border border-red-500 border-opacity-60 max-w-md shadow-[0_20px_50px_rgba(255,0,0,0.2)]">
        
        {/* Icono circular de advertencia */}
        <div className="w-20 h-20 bg-red-950 text-red-400 rounded-full flex items-center justify-center text-5xl mx-auto mb-6 border-4 border-red-500 border-opacity-40 shadow-inner animate-pulse">
          <IoAlertCircle />
        </div>

        <h2 className="text-3xl font-extrabold text-white mb-3 tracking-tight">
          ¡Ups! Algo salió mal
        </h2>
        
        <p className="text-gray-200 text-base mb-8 leading-relaxed font-medium">
          No pudimos conectar con la base de datos de Pokémon. Esto puede debido a restricciones en la red o problemas de conexión con el servidor externo.
        </p>

        <button
          onClick={() => reset()}
          className="w-full bg-gradient-to-r from-red-600 to-purple-600 hover:from-red-500 hover:to-purple-500 text-white font-bold py-3.5 px-6 rounded-xl transition duration-300 transform hover:scale-103 active:scale-97 shadow-lg text-lg flex items-center justify-center gap-2"
        >
          <span>Intentar cargar de nuevo</span>
        </button>
      </div>
    </div>
  );
}