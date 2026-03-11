import mongoose from 'mongoose';

const carSchema = new mongoose.Schema(
  {
    carName: {
      type: String,
      required: true,
    },
    carBrand: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    category: {
      type: String,
      enum: ['sedan', 'suv', 'compact suv', 'hatchback', 'other'],
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    kilometersDriven: {
      type: Number,
      required: true,
    },
    isSold: {
      type: Boolean,
      default: false,
    },
    customerReviews: {
      type: [String],
      default: [],
    },
    imageUrl: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Car = mongoose.model('Car', carSchema);
export default Car;
