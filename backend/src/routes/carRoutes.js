import express from 'express';
import { getCars, createCar, updateCar, deleteCar, getCarById, getSoldCars } from '../controller/carController.js';
import upload from '../middleware/upload.js';

const router = express.Router();

// Put /sold before /:id so it's not matched as an ID
router.get('/sold', getSoldCars);
router.get('/', getCars);
router.get('/:id', getCarById);
router.post('/', upload.single('image'), createCar);
router.put('/:id', upload.single('image'), updateCar);
router.delete('/:id', deleteCar);

export default router;
