import Restaurant from './restaurant.js';
import MenuItem from './menuItem.js';

// Setup associations AFTER all models are imported
Restaurant.hasMany(MenuItem, { foreignKey: 'restaurant_id', as: 'menu_items' });
MenuItem.belongsTo(Restaurant, { foreignKey: 'restaurant_id', as: 'restaurant' });

export { Restaurant, MenuItem };
