import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";
import { Table } from "./Table";
import { Promotion } from "../commercials/Promotion";

export interface OrderI {
  id?: number;
  date: Date;
  total: number;
  tableId?: number | null;
  promotionId?: number | null;
  status?: "ACTIVE" | "INACTIVE";
}

export class Order extends Model<OrderI> implements OrderI {
  public id!: number;
  public date!: Date;
  public total!: number;
  public tableId?: number | null;
  public promotionId?: number | null;
  public status!: "ACTIVE" | "INACTIVE";
}

Order.init(
  {
    id: {
      type: DataTypes.INTEGER,
      primaryKey: true,
      autoIncrement: true,
    },
    date: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    total: {
      type: DataTypes.FLOAT,
      allowNull: false,
    },
    tableId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    promotionId: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    status: {
      type: DataTypes.ENUM("ACTIVE", "INACTIVE"),
      defaultValue: "ACTIVE",
    },
  },
  {
    sequelize,
    modelName: "Order",
    tableName: "orders",
    timestamps: false,
  }
);

// 🔗 Relaciones
Order.belongsTo(Table, { foreignKey: "tableId", as: "table" });
Table.hasMany(Order, { foreignKey: "tableId", as: "orders" });

Order.belongsTo(Promotion, { foreignKey: "promotionId", as: "promotion" });
Promotion.hasMany(Order, { foreignKey: "promotionId", as: "orders" });
