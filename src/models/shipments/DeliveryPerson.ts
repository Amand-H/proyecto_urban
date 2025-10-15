import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";

export interface DeliveryPersonI {
  id?: number;
  name: string;
  phone: string;
  status?: "ACTIVE" | "INACTIVE";
}

export class DeliveryPerson extends Model<DeliveryPersonI> implements DeliveryPersonI {
  public id!: number;
  public name!: string;
  public phone!: string;
  public status!: "ACTIVE" | "INACTIVE";
}

DeliveryPerson.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    phone: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "DeliveryPerson",
    tableName: "delivery_persons",
    timestamps: false,
  }
);
