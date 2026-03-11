import { Link } from 'react-router-dom';
import { formatPrice } from '../lib/utils';
import { FaEdit, FaTrash, FaCheckCircle } from 'react-icons/fa';
import api from '../lib/axios';
import toast from 'react-hot-toast';

const CarCard = ({ car, onDelete, onMarkSold, isSoldList = false }) => {
  // Handle image URL - prepend backend URL if it's a local upload
  const imageUrl = car.imageUrl?.startsWith('/uploads') 
    ? `http://localhost:3000${car.imageUrl}` 
    : car.imageUrl;

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this car?')) {
      try {
        await api.delete(`/${car._id}`);
        toast.success('Car deleted successfully!');
        if (onDelete) onDelete(car._id);
      } catch (error) {
        toast.error('Failed to delete car');
      }
    }
  };

  const handleMarkSold = async () => {
    try {
      await api.put(`/${car._id}`, { ...car, isSold: true });
      toast.success('Car marked as sold!');
      if (onMarkSold) onMarkSold(car._id);
    } catch (error) {
      toast.error('Failed to mark car as sold');
    }
  };

  return (
    <div className="card bg-base-100 shadow-xl hover:-translate-y-1 hover:shadow-2xl transition-all duration-300 w-full group overflow-hidden">
      <figure className="h-48 relative overflow-hidden">
        <img src={imageUrl} alt={car.carName} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
        {car.isSold && (
          <div className="absolute top-3 right-3 badge badge-success badge-lg gap-1 shadow-lg text-white font-bold border-none">
            <FaCheckCircle /> Sold
          </div>
        )}
      </figure>
      <div className="card-body p-5">
        <div className="flex justify-between items-start mb-1">
          <h2 className="card-title text-xl font-bold truncate pr-2 text-base-content" title={car.carName}>
            {car.carName}
          </h2>
          <span className="badge badge-primary badge-outline mt-1 shrink-0">{car.category}</span>
        </div>
        
        <p className="text-sm font-semibold text-gray-500">{car.carBrand}</p>
        <p className="font-extrabold text-2xl text-secondary mt-1">{formatPrice(car.price)}</p>
        
        <div className="flex flex-wrap text-xs text-gray-600 font-medium gap-2 mt-3 mb-2">
          <span className="bg-base-200 px-2 py-1 rounded-md">{car.kilometersDriven.toLocaleString()} km driven</span>
        </div>
        
        <div className="card-actions justify-end mt-4 pt-4 border-t border-base-200 gap-2">
          {!isSoldList && !car.isSold && (
            <>
              <button onClick={handleMarkSold} className="btn btn-sm bg-green-500 hover:bg-green-600 text-white border-none tooltip tooltip-top" data-tip="Mark Sold">
                <FaCheckCircle /> Sold!
              </button>
              <Link to={`/edit/${car._id}`} className="btn btn-sm btn-info text-white tooltip tooltip-top" data-tip="Edit Listing">
                <FaEdit />
              </Link>
            </>
          )}
          <button onClick={handleDelete} className="btn btn-sm btn-error text-white tooltip tooltip-top" data-tip="Delete Listing">
            <FaTrash />
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarCard;
