
"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';
import bmwImg from '../app/bmw.jpg'; // Ajuste o caminho se necessário


type Car = {
  name: string;
  images: string[];
  details: string;
};

const cars: Car[] = [
  {
    name: 'BMW M3',
    images: ['/bmw.jpg', '/bmw.jpg', '/bmw.jpg'], // Teste: mesma imagem repetida
    details: 'Motor 3.0L Twin Turbo, 473 hp, 0-100 km/h em 4.1s.'
  },
  {
    name: 'Audi RS5',
    images: ['/audi.jpg'],
    details: 'Motor V6 2.9L Twin Turbo, 444 hp, 0-100 km/h em 3.9s.'
  },
  {
    name: 'Mercedes AMG C63',
    images: ['/mercedes.jpg'],
    details: 'Motor V8 4.0L Twin Turbo, 469 hp, 0-100 km/h em 4.0s.'
  },
  {
    name: 'Porsche 911',
    images: ['/porsche.jpg'],
    details: 'Motor 3.0L Twin Turbo, 379 hp, 0-100 km/h em 4.2s.'
  },
  {
    name: 'Lamborghini Huracán',
    images: ['/lamborghini.jpg'],
    details: 'Motor V10 5.2L, 631 hp, 0-100 km/h em 2.9s.'
  },
  {
    name: 'Ferrari F8',
    images: ['/ferrari.jpg'],
    details: 'Motor V8 3.9L Twin Turbo, 710 hp, 0-100 km/h em 2.9s.'
  },
  {
    name: 'Chevrolet Camaro',
    images: ['/camaro.jpg'],
    details: 'Motor V8 6.2L, 455 hp, 0-100 km/h em 4.0s.'
  },
  {
    name: 'Ford Mustang',
    images: ['/mustang.jpg'],
    details: 'Motor V8 5.0L, 450 hp, 0-100 km/h em 4.3s.'
  },
  {
    name: 'Nissan GT-R',
    images: ['/gtr.jpg'],
    details: 'Motor V6 3.8L Twin Turbo, 565 hp, 0-100 km/h em 2.9s.'
  },
];



export default function Home() {
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);
  const [carouselIdx, setCarouselIdx] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [isMobile, setIsMobile] = useState(false);
  const [page, setPage] = useState(1);
  const carsPerPage = 15;
  const totalPages = Math.ceil(cars.length / carsPerPage);
  const paginatedCars = cars.slice((page - 1) * carsPerPage, page * carsPerPage);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const handleCardClick = (car: Car) => {
    setSelectedCar(car);
    setCarouselIdx(0);
  };

  const handlePrev = () => {
    if (!selectedCar) return;
    setCarouselIdx((prev) => (prev === 0 ? selectedCar.images.length - 1 : prev - 1));
  };
  const handleNext = () => {
    if (!selectedCar) return;
    setCarouselIdx((prev) => (prev === selectedCar.images.length - 1 ? 0 : prev + 1));
  };

  // Mobile: swipe ou clique lateral
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setTouchStartX(e.touches[0].clientX);
  };
  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX === null) return;
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 50) handlePrev();
    if (diff < -50) handleNext();
    setTouchStartX(null);
  };
  const handleImageClick = (e: React.MouseEvent<HTMLImageElement, MouseEvent>) => {
    if (!selectedCar) return;
    const bounds = (e.target as HTMLImageElement).getBoundingClientRect();
    const x = e.clientX - bounds.left;
    if (x < bounds.width / 2) handlePrev();
    else handleNext();
  };

  const handlePageChange = (newPage: number) => {
    if (newPage >= 1 && newPage <= totalPages) setPage(newPage);
  };

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <h1>Jefferson</h1>


      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 w-full max-w-4xl">
        {paginatedCars.map((car) => (
          <button
            key={car.name}
            className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center transition hover:scale-105 focus:outline-none"
            onClick={() => handleCardClick(car)}
            type="button"
          >
            <img
              src={car.images[0]}
              alt={car.name}
              className="w-48 h-32 object-cover rounded mb-4 border"
            />
            <h2 className="text-lg font-semibold mb-2">{car.name}</h2>
          </button>
        ))}
      </div>

      {/* Paginação */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-6">
          <button
            onClick={() => handlePageChange(page - 1)}
            disabled={page === 1}
            className="px-3 py-1 rounded bg-gray-200 text-gray-600 disabled:opacity-50"
          >Anterior</button>
          <span className="text-gray-700">Página {page} de {totalPages}</span>
          <button
            onClick={() => handlePageChange(page + 1)}
            disabled={page === totalPages}
            className="px-3 py-1 rounded bg-gray-200 text-gray-600 disabled:opacity-50"
          >Próxima</button>
        </div>
      )}

      {selectedCar && (
        <div
          className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50"
          onClick={isMobile ? () => setSelectedCar(null) : undefined}
        >
          <div
            className="bg-white rounded-xl shadow-2xl p-4 sm:p-8 max-w-4xl w-full relative flex flex-col sm:flex-row items-center animate-fade-in"
            onClick={e => e.stopPropagation()}
          >
            {!isMobile && (
              <button
                className="absolute top-3 right-3 text-gray-400 hover:text-red-500 text-3xl font-bold focus:outline-none"
                onClick={() => setSelectedCar(null)}
                aria-label="Fechar"
              >
                &times;
              </button>
            )}
            <div
              className="w-full sm:w-4/5 flex items-center justify-center mb-6 sm:mb-0 relative"
              onTouchStart={isMobile ? handleTouchStart : undefined}
              onTouchEnd={isMobile ? handleTouchEnd : undefined}
            >
              {isMobile ? (
                <img
                  src={selectedCar.images[carouselIdx]}
                  alt={selectedCar.name}
                  className="w-full h-[220px] sm:h-[400px] object-cover rounded-lg border-2 border-gray-200 shadow select-none"
                  onClick={handleImageClick}
                  style={{ touchAction: 'pan-y' }}
                />
              ) : (
                <>
                  {carouselIdx > 0 && (
                    <button
                      onClick={handlePrev}
                      className="absolute left-2 inset-y-0 my-auto bg-white bg-opacity-50 hover:bg-opacity-80 text-black text-xl rounded-full w-7 h-7 flex items-center justify-center z-10 shadow-lg border border-gray-300"
                      style={{ transition: 'background 0.2s' }}
                    >
                      <span className="text-2xl font-bold">&#8249;</span>
                    </button>
                  )}
                  <img
                    src={selectedCar.images[carouselIdx]}
                    alt={selectedCar.name}
                    className="w-full h-[220px] sm:h-[400px] object-cover rounded-lg border-2 border-gray-200 shadow select-none"
                  />
                  {carouselIdx < selectedCar.images.length - 1 && (
                    <button
                      onClick={handleNext}
                      className="absolute right-2 inset-y-0 my-auto bg-white bg-opacity-50 hover:bg-opacity-80 text-black text-xl rounded-full w-7 h-7 flex items-center justify-center z-10 shadow-lg border border-gray-300"
                      style={{ transition: 'background 0.2s' }}
                    >
                      <span className="text-2xl font-bold">&#8250;</span>
                    </button>
                  )}
                </>
              )}
            </div>
            <div className="w-full sm:w-1/5 flex flex-col items-center justify-center px-2 sm:px-6">
              <h2
                className="text-xl sm:text-2xl font-extrabold mb-2 text-gray-800 text-center drop-shadow"
              >
                {selectedCar.name.split(' ')[0]}
              </h2>
              <div className="w-10 h-1 bg-gradient-to-r from-blue-400 to-blue-700 rounded-full mb-4" />
              <p className="text-gray-700 text-sm sm:text-base text-center leading-relaxed mb-2">{selectedCar.details}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
