import Car from '../models/carModel.js';
import mongoose from 'mongoose';

export const getCars = async (req, res) => {
  try {
    const { brand, sortPrice } = req.query;
    let query = {};
    if (brand) {
      query.carBrand = { $regex: new RegExp(brand, 'i') }; // case-insensitive search
    }

    let queryBuilder = Car.find({ ...query, isSold: false });

    if (sortPrice === 'p-desc') queryBuilder = queryBuilder.sort({ price: -1 });
    if (sortPrice === 'p-asc') queryBuilder = queryBuilder.sort({ price: 1 });

    const cars = await queryBuilder;
    res.status(200).json({ success: true, data: cars });
  } catch (error) {
    console.error("Error in fetching cars:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getSoldCars = async (req, res) => {
  try {
    const cars = await Car.find({ isSold: true });
    res.status(200).json({ success: true, data: cars });
  } catch (error) {
    console.error("Error in fetching sold cars:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const getCarById = async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(404).json({ success: false, message: "Invalid Car Id" });
    }
    const car = await Car.findById(id);
    if (!car) return res.status(404).json({ success: false, message: "Car not found" });
    res.status(200).json({ success: true, data: car });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const createCar = async (req, res) => {
  const car = req.body;
  
  if (!car.carName || !car.carBrand || !car.price || !car.category || !car.description || !car.kilometersDriven) {
    return res.status(400).json({ success: false, message: "Please provide all fields" });
  }

  if (!req.file) {
    return res.status(400).json({ success: false, message: "Please upload an image" });
  }

  // Set the image URL from uploaded file
  car.imageUrl = `/uploads/${req.file.filename}`;

  const newCar = new Car(car);

  try {
    await newCar.save();
    res.status(201).json({ success: true, data: newCar });
  } catch (error) {
    console.error("Error in Create car:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const updateCar = async (req, res) => {
  const { id } = req.params;
  const car = req.body;

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ success: false, message: "Invalid Car Id" });
  }

  // If a new image is uploaded, update the imageUrl
  if (req.file) {
    car.imageUrl = `/uploads/${req.file.filename}`;
  }

  try {
    const updatedCar = await Car.findByIdAndUpdate(id, car, { new: true });
    res.status(200).json({ success: true, data: updatedCar });
  } catch (error) {
    res.status(500).json({ success: false, message: "Server Error" });
  }
};

export const deleteCar = async (req, res) => {
  const { id } = req.params;
  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(404).json({ success: false, message: "Invalid Car Id" });
  }

  try {
    await Car.findByIdAndDelete(id);
    res.status(200).json({ success: true, message: "Car deleted" });
  } catch (error) {
    console.error("Error in Delete car:", error.message);
    res.status(500).json({ success: false, message: "Server Error" });
  }
};
