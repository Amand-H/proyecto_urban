import { Application } from "express";
import { DishController } from "../../controllers/catalogs/dish.controller";
import { authMiddleware } from "../../middleware/auth";

export class DishRoutes {
  public dishController: DishController = new DishController();

  public routes(app: Application): void {
    // =============== RUTAS SIN AUTENTICACIÓN ===============
    app.route("/api/dishes/public")
      .get(this.dishController.getAllDishes)
      .post(this.dishController.createDish);

    app.route("/api/dishes/public/:id")
      .get(this.dishController.getDishById)
      .patch(this.dishController.updateDish)
      .delete(this.dishController.deleteDish);

    app.route("/api/dishes/public/:id/logic")
      .delete(this.dishController.deleteDishAdv);

    // =============== RUTAS CON AUTENTICACIÓN ===============
    app.route("/api/dishes")
      .get(authMiddleware, this.dishController.getAllDishes)
      .post(authMiddleware, this.dishController.createDish);

    app.route("/api/dishes/:id")
      .get(authMiddleware, this.dishController.getDishById)
      .patch(authMiddleware, this.dishController.updateDish)
      .delete(authMiddleware, this.dishController.deleteDish);

    app.route("/api/dishes/:id/logic")
      .delete(authMiddleware, this.dishController.deleteDishAdv);
  }
}
