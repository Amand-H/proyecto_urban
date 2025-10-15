import { DataTypes, Model } from "sequelize";
import { sequelize } from "../../database/db";
import { Dish } from "./Dish";
import { Ingredient } from "./Ingredient";

export interface DishIngredientI {
  id?: number;
  dishId: number;
  ingredientId: number;
  quantity: number;
  status?: "ACTIVE" | "INACTIVE";
}

export class DishIngredient extends Model<DishIngredientI> implements DishIngredientI {
  public id!: number;
  public dishId!: number;
  public ingredientId!: number;
  public quantity!: number;
  public status!: "ACTIVE" | "INACTIVE";
}

DishIngredient.init(
  {
    dishId: { type: DataTypes.INTEGER, allowNull: false },
    ingredientId: { type: DataTypes.INTEGER, allowNull: false },
    quantity: { type: DataTypes.FLOAT, allowNull: false },
    status: { type: DataTypes.ENUM("ACTIVE", "INACTIVE"), defaultValue: "ACTIVE" },
  },
  {
    sequelize,
    modelName: "DishIngredient",
    tableName: "dish_ingredients",
    timestamps: false,
  }
);

// Relaciones
Dish.belongsToMany(Ingredient, { through: DishIngredient, foreignKey: "dishId", as: "ingredients" });
Ingredient.belongsToMany(Dish, { through: DishIngredient, foreignKey: "ingredientId", as: "dishes" });
