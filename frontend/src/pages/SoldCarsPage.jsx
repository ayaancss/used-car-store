import { useState, useEffect } from 'react';
import CarCard from '../components/CarCard';
import api from '../lib/axios';

const SoldCarsPage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSoldCars = async () => {
      try {
        const { data } = await api.get('/sold');
        setCars(data.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchSoldCars();
  }, []);

  const handleRemoveCar = (id) => {
    setCars(cars.filter(car => car._id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="bg-success text-success-content p-8 rounded-2xl shadow-lg border border-success mb-8">
        <h1 className="text-3xl font-bold mb-2">Sold vehicles</h1>
        <p className="opacity-90">Archive of cars that have been successfully sold.</p>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
           <span className="loading loading-spinner loading-lg text-success"></span>
        </div>
      ) : (
        <>
          {cars.length === 0 ? (
            <div className="text-center py-20 bg-base-100 rounded-3xl border border-base-200 flex flex-col items-center">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No cars sold yet</h3>
              <p className="text-gray-400">Mark cars as sold from the home page.</p>
            </div>
          ) : (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cars.map(car => (
                  <CarCard 
                    key={car._id} 
                    car={car} 
                    onDelete={handleRemoveCar} 
                    isSoldList={true}
                  />
                ))}
             </div>
          )}
        </>
      )}
    </div>
  );
};

export default SoldCarsPage;
