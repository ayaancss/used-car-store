import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../lib/axios';
import toast from 'react-hot-toast';

const categories = ['sedan', 'suv', 'compact suv', 'hatchback', 'other'];

const CreatePage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = !!id;

  const [formData, setFormData] = useState({
    carName: '',
    carBrand: '',
    price: '',
    category: 'sedan',
    description: '',
    kilometersDriven: '',
  });

  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isEdit) {
      const fetchCar = async () => {
        try {
          const { data } = await api.get(`/${id}`);
          setFormData({
            carName: data.data.carName,
            carBrand: data.data.carBrand,
            price: data.data.price,
            category: data.data.category,
            description: data.data.description,
            kilometersDriven: data.data.kilometersDriven,
          });
          // Set existing image URL for preview
          if (data.data.imageUrl) {
            setImagePreview(`http://localhost:3000${data.data.imageUrl}`);
          }
        } catch (error) {
          toast.error("Failed to load car details");
          navigate('/');
        }
      };
      fetchCar();
    }
  }, [id, navigate, isEdit]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    // Use FormData for file upload
    const submitData = new FormData();
    submitData.append('carName', formData.carName);
    submitData.append('carBrand', formData.carBrand);
    submitData.append('price', formData.price);
    submitData.append('category', formData.category);
    submitData.append('description', formData.description);
    submitData.append('kilometersDriven', formData.kilometersDriven);
    
    if (imageFile) {
      submitData.append('image', imageFile);
    } else if (!isEdit) {
      toast.error('Please upload a car image');
      setLoading(false);
      return;
    }

    try {
      if (isEdit) {
        await api.put(`/${id}`, submitData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Car updated successfully!');
      } else {
        await api.post('/', submitData, {
          headers: { 'Content-Type': 'multipart/form-data' }
        });
        toast.success('Car added successfully!');
      }
      navigate('/');
    } catch (error) {
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto py-6 animate-fade-in-up">
      <div className="bg-base-100 p-8 rounded-3xl shadow-xl border border-base-200">
        <h1 className="text-3xl font-extrabold text-center mb-8 text-primary">
          {isEdit ? 'Update Listing' : 'Sell Your Car'}
        </h1>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="form-control">
              <label className="label"><span className="label-text font-bold">Car Name</span></label>
              <input required type="text" name="carName" value={formData.carName} onChange={handleChange} placeholder="e.g. Honda City VX" className="input input-bordered focus:input-primary" />
            </div>
            
            <div className="form-control">
              <label className="label"><span className="label-text font-bold">Brand</span></label>
              <input required type="text" name="carBrand" value={formData.carBrand} onChange={handleChange} placeholder="e.g. Honda" className="input input-bordered focus:input-primary" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-bold">Price (₹)</span></label>
              <input required type="number" name="price" value={formData.price} onChange={handleChange} placeholder="e.g. 500000" className="input input-bordered focus:input-primary" />
            </div>

            <div className="form-control">
              <label className="label"><span className="label-text font-bold">Kilometers Driven</span></label>
              <input required type="number" name="kilometersDriven" value={formData.kilometersDriven} onChange={handleChange} placeholder="e.g. 25000" className="input input-bordered focus:input-primary" />
            </div>
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text font-bold">Category</span></label>
            <select name="category" value={formData.category} onChange={handleChange} className="select select-bordered focus:select-primary w-full">
              {categories.map(cat => (
                <option key={cat} value={cat}>{cat.charAt(0).toUpperCase() + cat.slice(1)}</option>
              ))}
            </select>
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text font-bold">Upload Car Image</span></label>
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleImageChange} 
              className="file-input file-input-bordered file-input-primary w-full" 
              required={!isEdit}
            />
            {imagePreview && (
              <div className="mt-4 rounded-xl overflow-hidden border border-base-200 h-48 w-full relative">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" onError={(e) => { e.target.style.display = 'none'; }} />
                <div className="absolute top-2 left-2 badge badge-neutral shadow font-bold">Preview</div>
              </div>
            )}
          </div>

          <div className="form-control">
            <label className="label"><span className="label-text font-bold">Description</span></label>
            <textarea required name="description" value={formData.description} onChange={handleChange} className="textarea textarea-bordered focus:textarea-primary h-24" placeholder="Brief details regarding condition, owner, specs..."></textarea>
          </div>

          <button type="submit" className={`btn btn-primary w-full text-white shadow-lg text-lg ${loading ? 'loading' : ''}`} disabled={loading}>
            {isEdit ? 'Save Changes' : 'Post Listing'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePage;
