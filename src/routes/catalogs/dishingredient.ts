import { Application } from "express";
import { DishIngredientController } from "../../controllers/catalogs/dishingredient.controller";
import { authMiddleware } from "../../middleware/auth";

export class DishIngredientRoutes {
  public dishIngredientController: DishIngredientController = new DishIngredientController();

  public routes(app: Application): void {
    // =============== RUTAS SIN AUTENTICACIÓN ===============
    app.route("/api/dish-ingredients/public")
      .get(this.dishIngredientController.getAllDishIngredients)
      .post(this.dishIngredientController.createDishIngredient);

    app.route("/api/dish-ingredients/public/:id")
      .get(this.dishIngredientController.getDishIngredientById)
      .patch(this.dishIngredientController.updateDishIngredient)
      .delete(this.dishIngredientController.deleteDishIngredient);

    app.route("/api/dish-ingredients/public/:id/logic")
      .delete(this.dishIngredientController.deleteDishIngredientAdv);

    // =============== RUTAS CON AUTENTICACIÓN ===============
    app.route("/api/dish-ingredients")
      .get(authMiddleware, this.dishIngredientController.getAllDishIngredients)
      .post(authMiddleware, this.dishIngredientController.createDishIngredient);

    app.route("/api/dish-ingredients/:id")
      .get(authMiddleware, this.dishIngredientController.getDishIngredientById)
      .patch(authMiddleware, this.dishIngredientController.updateDishIngredient)
      .delete(authMiddleware, this.dishIngredientController.deleteDishIngredient);

    app.route("/api/dish-ingredients/:id/logic")
      .delete(authMiddleware, this.dishIngredientController.deleteDishIngredientAdv);
  }
}
