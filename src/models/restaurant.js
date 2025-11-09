import { DataTypes } from 'sequelize';
import db from '../db/config.js';

const Restaurant = db.define('Restaurant', {
  restaurant_id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  location: {
    type: DataTypes.STRING,
    allowNull: true,
  },
}, {
  tableName: 'restaurants',
  timestamps: false,
});

export default Restaurant;
