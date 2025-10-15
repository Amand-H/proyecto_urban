import { Application } from "express";
import { PromotionController } from "../../controllers/commercials/promotion.controller";
import { authMiddleware } from "../../middleware/auth";

export class PromotionRoutes {
  public promotionController: PromotionController = new PromotionController();

  public routes(app: Application): void {
    // =============== RUTAS SIN AUTENTICACIÓN ===============
    app.route("/api/promotions/public")
      .get(this.promotionController.getAllPromotions)
      .post(this.promotionController.createPromotion);

    app.route("/api/promotions/public/:id")
      .get(this.promotionController.getPromotionById)
      .patch(this.promotionController.updatePromotion)
      .delete(this.promotionController.deletePromotion);

    app.route("/api/promotions/public/:id/logic")
      .delete(this.promotionController.deletePromotionAdv);

    // =============== RUTAS CON AUTENTICACIÓN ===============
    app.route("/api/promotions")
      .get(authMiddleware, this.promotionController.getAllPromotions)
      .post(authMiddleware, this.promotionController.createPromotion);

    app.route("/api/promotions/:id")
      .get(authMiddleware, this.promotionController.getPromotionById)
      .patch(authMiddleware, this.promotionController.updatePromotion)
      .delete(authMiddleware, this.promotionController.deletePromotion);

    app.route("/api/promotions/:id/logic")
      .delete(authMiddleware, this.promotionController.deletePromotionAdv);
  }
}
