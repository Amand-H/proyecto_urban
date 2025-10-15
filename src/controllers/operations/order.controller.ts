import { Request, Response } from "express";
import { Order, OrderI } from "../../models/operations/Order";
import { Table } from "../../models/operations/Table";
import { Promotion } from "../../models/commercials/Promotion";

export class OrderController {
  // ✅ Obtener todas las órdenes activas
  public async getAllOrders(req: Request, res: Response) {
  try {
    const orders: OrderI[] = await Order.findAll({
      where: { status: "ACTIVE" },
      include: [
        { model: Table, as: "table" },
        { model: Promotion, as: "promotion" },
      ],
    });
    res.status(200).json({ orders });
  } catch (error: any) {
    console.error("❌ Error en getAllOrders:", error);
    res.status(500).json({ error: "Error fetching orders", detail: error.message });
  }
}


  // ✅ Obtener una orden por ID
  public async getOrderById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await Order.findOne({
        where: { id, status: "ACTIVE" },
        include: [
          { model: Table, as: "table" },
          { model: Promotion, as: "promotion" },
        ],
      });
      if (order) res.status(200).json(order);
      else res.status(404).json({ error: "Order not found" });
    } catch {
      res.status(500).json({ error: "Error fetching order" });
    }
  }

  // ✅ Crear una nueva orden
  public async createOrder(req: Request, res: Response) {
    try {
      const { date, total, tableId, promotionId, status } = req.body;

      const newOrder = await Order.create({
        date,
        total,
        tableId,
        promotionId,
        status: status || "ACTIVE",
      });

      res.status(201).json(newOrder);
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // ✅ Actualizar una orden existente
  public async updateOrder(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { date, total, tableId, promotionId, status } = req.body;

      const order = await Order.findOne({ where: { id, status: "ACTIVE" } });

      if (order) {
        await order.update({ date, total, tableId, promotionId, status });
        res.status(200).json(order);
      } else res.status(404).json({ error: "Order not found or inactive" });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // ✅ Eliminar una orden físicamente
  public async deleteOrder(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await Order.findByPk(id);

      if (order) {
        await order.destroy();
        res.status(200).json({ message: "Order deleted" });
      } else res.status(404).json({ error: "Order not found" });
    } catch {
      res.status(500).json({ error: "Error deleting order" });
    }
  }

  // ✅ Eliminar lógicamente (cambiar status a INACTIVE)
  public async deleteOrderAdv(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const order = await Order.findOne({ where: { id, status: "ACTIVE" } });

      if (order) {
        await order.update({ status: "INACTIVE" });
        res.status(200).json({ message: "Order marked as inactive" });
      } else res.status(404).json({ error: "Order not found" });
    } catch {
      res.status(500).json({ error: "Error marking order inactive" });
    }
  }
}
