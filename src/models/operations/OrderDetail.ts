import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";
import { Order } from "./Order";
import { Dish } from "../catalogs/Dish";

export interface OrderDetailI {
  id?: number;
  orderId: number;
  dishId: number;
  quantity: number;
  subtotal: number;
  status?: "ACTIVE" | "INACTIVE"; // 👈 agregado para eliminación lógica
}

export class OrderDetail extends Model<OrderDetailI> implements OrderDetailI {
  public id!: number;
  public orderId!: number;
  public dishId!: number;
  public quantity!: number;
  public subtotal!: number;
  public status!: "ACTIVE" | "INACTIVE"; // 👈 agregado
}

OrderDetail.init(
  {
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    dishId: { type: DataTypes.INTEGER, allowNull: false },
    quantity: { type: DataTypes.INTEGER, allowNull: false },
    subtotal: { type: DataTypes.FLOAT, allowNull: false },
    status: { 
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"), 
      defaultValue: "ACTIVE" 
    }, // 👈 nuevo campo
  },
  {
    sequelize,
    modelName: "OrderDetail",
    tableName: "order_details",
    timestamps: false,
  }
);

// 🔗 Relaciones con las tablas relacionadas
Order.belongsToMany(Dish, { through: OrderDetail, foreignKey: "orderId", as: "dishes" });
Dish.belongsToMany(Order, { through: OrderDetail, foreignKey: "dishId", as: "orders" });
