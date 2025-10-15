import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";

export interface CategoryI {
  id?: number;
  name: string;
  status?: "ACTIVE" | "INACTIVE";
}

export class Category extends Model<CategoryI> implements CategoryI {
  public id!: number;
  public name!: string;
  public status!: "ACTIVE" | "INACTIVE";
}

Category.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "Category",
    tableName: "categories",
    timestamps: false,
  }
);
