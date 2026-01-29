// 

/* eslint-disable prettier/prettier */
import { DataSource, DataSourceOptions } from 'typeorm';
import * as dotenv from 'dotenv';

import { Auth } from 'src/database/core/auth.entity';
import { Products } from 'src/database/core/products.entity';
import { Orders } from 'src/database/core/order.entity';
import { OrderItem } from 'src/database/core/order-item.entity';
import { Cart } from 'src/database/core/cart.entity';
import { CartItem } from 'src/database/core/cart-item.entity';

dotenv.config();

/**
 * IMPORTANT:
 * - Uses DATABASE_URL (required for Aiven)
 * - SSL enabled
 * - synchronize disabled for production
 */

export const dataSourceOptions: DataSourceOptions = {
  type: 'postgres',

  // 🔑 Aiven connection
  url: process.env.DATABASE_URL,

  // 🧠 NestJS entities
  entities: [
    Auth,
    Orders,
    OrderItem,
    Cart,
    CartItem,
    Products,
  ],

  // 🚫 NEVER true in production
  synchronize: false,

  // 📦 Compiled migrations
  migrations: ['dist/database/migrations/*.js'],

  // 🔐 Aiven requires SSL
  ssl: {
    rejectUnauthorized: false,
  },
};

export const AppDataSource = new DataSource(dataSourceOptions);
export default AppDataSource;
