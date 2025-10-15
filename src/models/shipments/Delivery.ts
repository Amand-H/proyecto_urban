import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";
import { Order } from "../operations/Order";
import { DeliveryPerson } from "./DeliveryPerson";

export interface DeliveryI {
  id?: number;
  address: string;
  deliveryDate: Date;
  orderId: number;
  deliveryPersonId: number;
  status?: "ACTIVE" | "INACTIVE";
}

export class Delivery extends Model<DeliveryI> implements DeliveryI {
  public id!: number;
  public address!: string;
  public deliveryDate!: Date;
  public orderId!: number;
  public deliveryPersonId!: number;
  public status!: "ACTIVE" | "INACTIVE";
}

Delivery.init(
  {
    address: { type: DataTypes.STRING, allowNull: false },
    deliveryDate: { type: DataTypes.DATE, allowNull: false },
    orderId: { type: DataTypes.INTEGER, allowNull: true },
    deliveryPersonId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "Delivery",
    tableName: "deliveries",
    timestamps: false,
  }
);

// Relaciones
Delivery.belongsTo(Order, { foreignKey: "orderId", as: "order" });
Order.hasOne(Delivery, { foreignKey: "orderId", as: "delivery" });

Delivery.belongsTo(DeliveryPerson, { foreignKey: "deliveryPersonId", as: "deliveryPerson" });
DeliveryPerson.hasMany(Delivery, { foreignKey: "deliveryPersonId", as: "deliveries" });
