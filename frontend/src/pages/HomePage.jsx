import { useState, useEffect } from 'react';
import CarCard from '../components/CarCard';
import api from '../lib/axios';
import { FaSearch } from 'react-icons/fa';

const HomePage = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [brandSearch, setBrandSearch] = useState('');
  const [sortPrice, setSortPrice] = useState('');

  const fetchCars = async () => {
    try {
      setLoading(true);
      let query = '?';
      if (brandSearch) query += `brand=${brandSearch}&`;
      if (sortPrice) query += `sortPrice=${sortPrice}`;
      
      const { data } = await api.get(`/${query}`);
      setCars(data.data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Adding a debounce would be better for a real app, but this will do since we trigger explicitly for now or on enter
    const timer = setTimeout(() => {
        fetchCars();
    }, 500);
    return () => clearTimeout(timer);
  }, [brandSearch, sortPrice]);

  const handleRemoveCar = (id) => {
    setCars(cars.filter(car => car._id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Filters Section */}
      <div className="bg-base-100 p-6 rounded-2xl shadow-sm border border-base-200">
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-xs flex-1">
            <input 
              type="text" 
              placeholder="Search by brand..." 
              className="input input-bordered w-full pl-10 focus:input-primary transition-all"
              value={brandSearch}
              onChange={(e) => setBrandSearch(e.target.value)}
            />
            <FaSearch className="absolute left-3 top-3.5 text-gray-400" />
          </div>
          <div className="w-full md:w-auto flex items-center gap-3">
             <span className="text-sm font-semibold text-gray-500 whitespace-nowrap hidden sm:block">Sort by:</span>
             <select 
               className="select select-bordered w-full focus:select-primary"
               value={sortPrice}
               onChange={(e) => setSortPrice(e.target.value)}
             >
               <option value="">Newest Arrivals</option>
               <option value="p-asc">Price: Low to High</option>
               <option value="p-desc">Price: High to Low</option>
             </select>
          </div>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-20">
          <span className="loading loading-spinner loading-lg text-primary"></span>
        </div>
      ) : (
        <>
          {cars.length === 0 ? (
            <div className="text-center py-20 bg-base-100 rounded-3xl border border-base-200 shadow-sm">
              <h3 className="text-2xl font-bold text-gray-600 mb-2">No cars available</h3>
              <p className="text-gray-400">Try adjusting your filters or check back later.</p>
            </div>
          ) : (
             <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {cars.map(car => (
                  <CarCard 
                    key={car._id} 
                    car={car} 
                    onDelete={handleRemoveCar} 
                    onMarkSold={handleRemoveCar} // Remove from list once sold
                  />
                ))}
             </div>
          )}
        </>
      )}
    </div>
  );
};

export default HomePage;
