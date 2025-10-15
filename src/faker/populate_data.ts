import { faker } from "@faker-js/faker";
import { sequelize } from "../database/db";

import { Category } from "../models/catalogs/Category";
import { Dish } from "../models/catalogs/Dish";
import { Ingredient } from "../models/catalogs/Ingredient";
import { DishIngredient } from "../models/catalogs/DishIngredient";
import { Promotion } from "../models/commercials/Promotion";
import { Table } from "../models/operations/Table";
import { Order } from "../models/operations/Order";
import { OrderDetail } from "../models/operations/OrderDetail";
import { Payment } from "../models/commercials/Payment";
import { DeliveryPerson } from "../models/shipments/DeliveryPerson";
import { Delivery } from "../models/shipments/Delivery";

async function createFakeData() {
  try {
    console.log("🔌 Conectando a la base de datos...");
    await sequelize.authenticate();
    console.log("✅ Conexión establecida correctamente.");

    // ⚙️ Descomenta si quieres limpiar la DB antes de poblarla
    // await sequelize.sync({ force: true });

    console.log("🧩 Creando datos independientes...");

    // Categorías
    const categoriesData = Array.from({ length: 5 }).map(() => ({
      name: faker.commerce.department(),
      status: "ACTIVE" as const,
    }));
    const categories = await Category.bulkCreate(categoriesData);

    // Ingredientes
    const ingredientsData = Array.from({ length: 20 }).map(() => ({
      name: faker.commerce.productMaterial(),
      stock: faker.number.int({ min: 10, max: 500 }),
      unit: faker.helpers.arrayElement(["kg", "g", "L", "ml", "u"]),
      status: "ACTIVE" as const,
    }));
    const ingredients = await Ingredient.bulkCreate(ingredientsData);

    // Promociones
    const promotionsData = Array.from({ length: 5 }).map(() => ({
      name: faker.commerce.productAdjective(),
      description: faker.lorem.sentence(),
      discount: faker.number.float({ min: 5, max: 30 }),
      status: "ACTIVE" as const,
    }));
    const promotions = await Promotion.bulkCreate(promotionsData);

    // Mesas
    const tablesData = Array.from({ length: 10 }).map((_, i) => ({
      number: i + 1,
      capacity: faker.number.int({ min: 2, max: 8 }),
      status: "ACTIVE" as const,
    }));
    const tables = await Table.bulkCreate(tablesData);

    // Repartidores
    const deliveryPeopleData = Array.from({ length: 5 }).map(() => ({
      name: faker.person.fullName(),
      phone: faker.phone.number(),
      status: "ACTIVE" as const,
    }));
    const deliveryPeople = await DeliveryPerson.bulkCreate(deliveryPeopleData);

    console.log("🍽️ Creando platos...");

    // Platos
    const dishesData = Array.from({ length: 15 }).map(() => ({
      name: faker.commerce.productName(),
      description: faker.commerce.productDescription(),
      price: faker.number.float({ min: 5, max: 50 }),
      categoryId: faker.helpers.arrayElement(categories).id,
      status: "ACTIVE" as const,
    }));
    const dishes = await Dish.bulkCreate(dishesData);

    console.log("🧄 Creando relaciones plato-ingrediente...");

    // Relación DishIngredient
    const dishIngredientsData: any[] = [];

    for (const dish of dishes) {
      const usedIngredients = new Set<number>();
      for (let i = 0; i < 4; i++) {
        const ingredient = faker.helpers.arrayElement(ingredients);
        if (usedIngredients.has(ingredient.id!)) continue;
        usedIngredients.add(ingredient.id!);
        dishIngredientsData.push({
          dishId: dish.id!,
          ingredientId: ingredient.id!,
          quantity: faker.number.int({ min: 1, max: 5 }),
          status: "ACTIVE" as const,
        });
      }
    }
    await DishIngredient.bulkCreate(dishIngredientsData);

    console.log("🧾 Creando órdenes...");

    // Órdenes
    const ordersData = Array.from({ length: 20 }).map(() => ({
      date: faker.date.recent({ days: 30 }),
      total: faker.number.float({ min: 20, max: 200 }),
      tableId: faker.helpers.arrayElement(tables).id,
      promotionId: faker.helpers.arrayElement(promotions).id,
      status: "ACTIVE" as const,
    }));
    const orders = await Order.bulkCreate(ordersData);

    console.log("🍝 Creando detalles de órdenes...");

    // Detalles de órdenes
    const orderDetailsData = [];
    for (const order of orders) {
      const usedDishes = new Set<number>();
      for (let i = 0; i < 3; i++) {
        const dish = faker.helpers.arrayElement(dishes);
        if (usedDishes.has(dish.id!)) continue;
        usedDishes.add(dish.id!);
        const quantity = faker.number.int({ min: 1, max: 5 });
        orderDetailsData.push({
          orderId: order.id!,
          dishId: dish.id!,
          quantity,
          subtotal: dish.price * quantity,
          status: "ACTIVE" as const,
        });
      }
    }
    await OrderDetail.bulkCreate(orderDetailsData);

    console.log("💳 Creando pagos...");

    // Pagos
    const paymentsData = orders.map((order) => ({
      orderId: order.id!,
      amount: order.total,
      paymentDate: faker.date.recent(),
      method: faker.helpers.arrayElement(["Efectivo", "Tarjeta", "Transferencia"]),
      status: "ACTIVE" as const,
    }));
    await Payment.bulkCreate(paymentsData);

    console.log("🚚 Creando entregas...");

    // Entregas
    const deliveriesData = orders
      .filter(() => faker.datatype.boolean())
      .map((order) => ({
        address: faker.location.streetAddress(),
        deliveryDate: faker.date.future({ years: 1 }),
        orderId: order.id!,
        deliveryPersonId: faker.helpers.arrayElement(deliveryPeople).id!,
        status: "ACTIVE" as const,
      }));
    await Delivery.bulkCreate(deliveriesData);

    console.log("✅ Datos falsos creados exitosamente en todas las tablas.");
  } catch (error) {
    console.error("❌ Error al crear datos falsos:", error);
  } finally {
    await sequelize.close();
    console.log("🔒 Conexión cerrada.");
  }
}

createFakeData();
