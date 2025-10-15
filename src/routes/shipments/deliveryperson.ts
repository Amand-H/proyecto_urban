import { Application } from "express";
import { DeliveryPersonController } from "../../controllers/shipments/deliveryperson.controller";
import { authMiddleware } from "../../middleware/auth";

export class DeliveryPersonRoutes {
  public deliveryPersonController: DeliveryPersonController = new DeliveryPersonController();

  public routes(app: Application): void {
    // =============== RUTAS SIN AUTENTICACIÓN ===============
    app.route("/api/delivery-persons/public")
      .get(this.deliveryPersonController.getAllDeliveryPersons)
      .post(this.deliveryPersonController.createDeliveryPerson);

    app.route("/api/delivery-persons/public/:id")
      .get(this.deliveryPersonController.getDeliveryPersonById)
      .patch(this.deliveryPersonController.updateDeliveryPerson)
      .delete(this.deliveryPersonController.deleteDeliveryPerson);

    app.route("/api/delivery-persons/public/:id/logic")
      .delete(this.deliveryPersonController.deleteDeliveryPersonAdv);

    // =============== RUTAS CON AUTENTICACIÓN ===============
    app.route("/api/delivery-persons")
      .get(authMiddleware, this.deliveryPersonController.getAllDeliveryPersons)
      .post(authMiddleware, this.deliveryPersonController.createDeliveryPerson);

    app.route("/api/delivery-persons/:id")
      .get(authMiddleware, this.deliveryPersonController.getDeliveryPersonById)
      .patch(authMiddleware, this.deliveryPersonController.updateDeliveryPerson)
      .delete(authMiddleware, this.deliveryPersonController.deleteDeliveryPerson);

    app.route("/api/delivery-persons/:id/logic")
      .delete(authMiddleware, this.deliveryPersonController.deleteDeliveryPersonAdv);
  }
}
