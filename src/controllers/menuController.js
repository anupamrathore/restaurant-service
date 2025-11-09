import MenuItem from '../models/menuItem.js';

// Create a new menu item for a restaurant
export const createMenuItem = async (req, res) => {
  try {
    const restaurantId = req.params.restaurantId; // matches router

    // Ensure restaurant_id is added
    const menuItem = await MenuItem.create({
      ...req.body,
      restaurant_id: restaurantId,
    });

    res.status(201).json(menuItem);
  } catch (err) {
    console.error('Error creating menu item:', err);
    res.status(400).json({ error: err.message });
  }
};

// Get all menu items for a restaurant
export const getAllMenuItems = async (req, res) => {
  try {
    const restaurantId = req.params.restaurantId; // matches router

    const menuItems = await MenuItem.findAll({
      where: { restaurant_id: restaurantId },
    });

    res.json(menuItems);
  } catch (err) {
    console.error('Error fetching menu items:', err);
    res.status(400).json({ error: err.message });
  }
};

// Get a specific menu item by ID for a restaurant
export const getMenuItemById = async (req, res) => {
  try {
    const restaurantId = req.params.restaurantId; // matches router
    const menuItemId = req.params.id; // router param for menu item

    const menuItem = await MenuItem.findOne({
      where: { item_id: menuItemId, restaurant_id: restaurantId },
    });

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(menuItem);
  } catch (err) {
    console.error('Error fetching menu item:', err);
    res.status(400).json({ error: err.message });
  }
};
