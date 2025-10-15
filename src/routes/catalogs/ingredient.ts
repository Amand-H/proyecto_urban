import { Application } from "express";
import { IngredientController } from "../../controllers/catalogs/ingredient.controller";
import { authMiddleware } from "../../middleware/auth";

export class IngredientRoutes {
  public ingredientController: IngredientController = new IngredientController();

  public routes(app: Application): void {
    // =============== RUTAS SIN AUTENTICACIÓN ===============
    app.route("/api/ingredients/public")
      .get(this.ingredientController.getAllIngredients)
      .post(this.ingredientController.createIngredient);

    app.route("/api/ingredients/public/:id")
      .get(this.ingredientController.getIngredientById)
      .patch(this.ingredientController.updateIngredient)
      .delete(this.ingredientController.deleteIngredient);

    app.route("/api/ingredients/public/:id/logic")
      .delete(this.ingredientController.deleteIngredientAdv);

    // =============== RUTAS CON AUTENTICACIÓN ===============
    app.route("/api/ingredients")
      .get(authMiddleware, this.ingredientController.getAllIngredients)
      .post(authMiddleware, this.ingredientController.createIngredient);

    app.route("/api/ingredients/:id")
      .get(authMiddleware, this.ingredientController.getIngredientById)
      .patch(authMiddleware, this.ingredientController.updateIngredient)
      .delete(authMiddleware, this.ingredientController.deleteIngredient);

    app.route("/api/ingredients/:id/logic")
      .delete(authMiddleware, this.ingredientController.deleteIngredientAdv);
  }
}
