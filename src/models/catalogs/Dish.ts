import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";
import { Category } from "./Category";

export interface DishI {
  id?: number;
  name: string;
  description?: string;
  price: number;
  categoryId: number;
  status?: "ACTIVE" | "INACTIVE";
}

export class Dish extends Model<DishI> implements DishI {
  public id!: number;
  public name!: string;
  public description?: string;
  public price!: number;
  public categoryId!: number;
  public status!: "ACTIVE" | "INACTIVE";
}

Dish.init(
  {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.STRING, allowNull: true },
    price: { type: DataTypes.FLOAT, allowNull: false },
    categoryId: { type: DataTypes.INTEGER, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "Dish",
    tableName: "dishes",
    timestamps: false,
  }
);

Dish.belongsTo(Category, { foreignKey: "categoryId", as: "category" });
Category.hasMany(Dish, { foreignKey: "categoryId", as: "dishes" });
