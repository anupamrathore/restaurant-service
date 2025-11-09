import express from 'express';
import {
  createRestaurant,
  getAllRestaurants,
  getRestaurantById,
} from '../controllers/restaurantController.js';
import {
  createMenuItem,
  getAllMenuItems,
  getMenuItemById,
} from '../controllers/menuController.js';
import { healthCheck } from '../controllers/healthController.js'; // ✅ new import

const router = express.Router();

// ✅ Health check route
router.get('/health', healthCheck);

// Restaurant routes
router.post('/restaurants', createRestaurant);
router.get('/restaurants', getAllRestaurants);
router.get('/restaurants/:id', getRestaurantById);

// MenuItem routes
router.post('/restaurants/:restaurantId/menu-items', createMenuItem);
router.get('/restaurants/:restaurantId/menu-items', getAllMenuItems);
router.get('/restaurants/:restaurantId/menu-items/:id', getMenuItemById);

export default router;
