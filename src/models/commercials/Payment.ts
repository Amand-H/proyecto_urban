import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";
import { Order } from "../operations/Order";

export interface PaymentI {
  id?: number;
  orderId: number;
  amount: number;
  paymentDate: Date;
  method: string;
  status?: "ACTIVE" | "INACTIVE";
}

export class Payment extends Model<PaymentI> implements PaymentI {
  public id!: number;
  public orderId!: number;
  public amount!: number;
  public paymentDate!: Date;
  public method!: string;
  public status!: "ACTIVE" | "INACTIVE";
}

Payment.init(
  {
    orderId: { type: DataTypes.INTEGER, allowNull: false },
    amount: { type: DataTypes.FLOAT, allowNull: false },
    paymentDate: { type: DataTypes.DATE, allowNull: false },
    method: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "Payment",
    tableName: "payments",
    timestamps: false,
  }
);

// Relaciones
Payment.belongsTo(Order, { foreignKey: "orderId", as: "order" });
Order.hasOne(Payment, { foreignKey: "orderId", as: "payment" });
