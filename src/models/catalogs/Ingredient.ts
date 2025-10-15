import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";

export interface IngredientI {
  id?: number;
  name: string;
  stock: number;
  unit: string;
  status?: "ACTIVE" | "INACTIVE";
}

export class Ingredient extends Model<IngredientI> implements IngredientI {
  public id!: number;
  public name!: string;
  public stock!: number;
  public unit!: string;
  public status!: "ACTIVE" | "INACTIVE";
}

Ingredient.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    stock: { type: DataTypes.FLOAT, allowNull: false },
    unit: { type: DataTypes.STRING, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "Ingredient",
    tableName: "ingredients",
    timestamps: false,
  }
);
