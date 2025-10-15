import { Request, Response } from "express";
import { OrderDetail } from "../../models/operations/OrderDetail";

export class OrderDetailController {
  // Obtener todos los detalles de pedidos
  public async getAllOrderDetails(req: Request, res: Response) {
    try {
      const orderDetails = await OrderDetail.findAll();
      res.status(200).json(orderDetails);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener los detalles de pedidos", error });
    }
  }

  // Obtener detalle de pedido por ID
  public async getOrderDetailById(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const orderDetail = await OrderDetail.findByPk(id);
      if (!orderDetail) return res.status(404).json({ message: "Detalle de pedido no encontrado" });
      res.status(200).json(orderDetail);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener el detalle de pedido", error });
    }
  }

  // Crear detalle de pedido
  public async createOrderDetail(req: Request, res: Response) {
    try {
      const newOrderDetail = await OrderDetail.create(req.body);
      res.status(201).json(newOrderDetail);
    } catch (error) {
      res.status(500).json({ message: "Error al crear el detalle de pedido", error });
    }
  }

  // Actualizar detalle de pedido
  public async updateOrderDetail(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const orderDetail = await OrderDetail.findByPk(id);
      if (!orderDetail) return res.status(404).json({ message: "Detalle de pedido no encontrado" });

      await orderDetail.update(req.body);
      res.status(200).json(orderDetail);
    } catch (error) {
      res.status(500).json({ message: "Error al actualizar el detalle de pedido", error });
    }
  }

  // Eliminar detalle de pedido (físico)
  public async deleteOrderDetail(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const deleted = await OrderDetail.destroy({ where: { id } });
      if (!deleted) return res.status(404).json({ message: "Detalle de pedido no encontrado" });
      res.status(200).json({ message: "Detalle de pedido eliminado físicamente" });
    } catch (error) {
      res.status(500).json({ message: "Error al eliminar el detalle de pedido", error });
    }
  }

  // ✅ Eliminar detalle de pedido (lógico)
  public async deleteOrderDetailAdv(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const orderDetail = await OrderDetail.findByPk(id);
      if (!orderDetail) return res.status(404).json({ message: "Detalle de pedido no encontrado" });

      await orderDetail.update({ status: "INACTIVE" });
      res.status(200).json({ message: "Detalle de pedido eliminado lógicamente" });
    } catch (error) {
      res.status(500).json({ message: "Error al eliminar lógicamente el detalle de pedido", error });
    }
  }
}
