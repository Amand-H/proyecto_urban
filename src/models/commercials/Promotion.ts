import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";

export interface PromotionI {
  id?: number;
  name: string;
  description?: string;
  discount: number;
  status?: "ACTIVE" | "INACTIVE";
}

export class Promotion extends Model<PromotionI> implements PromotionI {
  public id!: number;
  public name!: string;
  public description?: string;
  public discount!: number;
  public status!: "ACTIVE" | "INACTIVE";
}

Promotion.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: true },
    discount: { type: DataTypes.FLOAT, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "Promotion",
    tableName: "promotions",
    timestamps: false,
  }
);
