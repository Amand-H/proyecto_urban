import { Application } from "express";
import { TableController } from "../../controllers/operations/table.controller";
import { authMiddleware } from "../../middleware/auth";

export class TableRoutes {
  public tableController: TableController = new TableController();

  public routes(app: Application): void {
    // =============== RUTAS SIN AUTENTICACIÓN ===============
    app.route("/api/tables/public")
      .get(this.tableController.getAllTables)
      .post(this.tableController.createTable);

    app.route("/api/tables/public/:id")
      .get(this.tableController.getTableById)
      .patch(this.tableController.updateTable)
      .delete(this.tableController.deleteTable);

    app.route("/api/tables/public/:id/logic")
      .delete(this.tableController.deleteTableAdv);

    // =============== RUTAS CON AUTENTICACIÓN ===============
    app.route("/api/tables")
      .get(authMiddleware, this.tableController.getAllTables)
      .post(authMiddleware, this.tableController.createTable);

    app.route("/api/tables/:id")
      .get(authMiddleware, this.tableController.getTableById)
      .patch(authMiddleware, this.tableController.updateTable)
      .delete(authMiddleware, this.tableController.deleteTable);

    app.route("/api/tables/:id/logic")
      .delete(authMiddleware, this.tableController.deleteTableAdv);
  }
}
