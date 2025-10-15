import { Request, Response } from "express";
import { Delivery } from "../../models/shipments/Delivery";
import { Order } from "../../models/operations/Order";
import { DeliveryPerson } from "../../models/shipments/DeliveryPerson";

export class DeliveryController {
  // Obtener todos los envíos activos
  public async getAllDeliveries(req: Request, res: Response): Promise<void> {
    try {
      const deliveries = await Delivery.findAll({
        where: { status: "ACTIVE" },
        include: [
          { model: Order, as: "order" },
          { model: DeliveryPerson, as: "deliveryPerson" },
        ],
      });
      res.status(200).json(deliveries);
    } catch (error) {
      res.status(500).json({ message: "Error al obtener las entregas", error });
    }
  }

  // Obtener una entrega por ID
  public async getDeliveryById(req: Request, res: Response): Promise<void> {
    try {
      const delivery = await Delivery.findByPk(req.params.id, {
        include: [
          { model: Order, as: "order" },
          { model: DeliveryPerson, as: "deliveryPerson" },
        ],
      });
      delivery
        ? res.status(200).json(delivery)
        : res.status(404).json({ message: "Entrega no encontrada" });
    } catch (error) {
      res.status(500).json({ message: "Error al obtener la entrega", error });
    }
  }

  // Crear una nueva entrega
  public async createDelivery(req: Request, res: Response): Promise<void> {
    try {
      const newDelivery = await Delivery.create(req.body);
      res.status(201).json(newDelivery);
    } catch (error) {
      res.status(500).json({ message: "Error al crear la entrega", error });
    }
  }

  // Actualizar una entrega
  public async updateDelivery(req: Request, res: Response): Promise<void> {
    try {
      const delivery = await Delivery.findByPk(req.params.id);
      if (!delivery) {
        res.status(404).json({ message: "Entrega no encontrada" });
        return;
      }

      await delivery.update(req.body);
      res.status(200).json({ message: "Entrega actualizada correctamente", delivery });
    } catch (error) {
      res.status(500).json({ message: "Error al actualizar la entrega", error });
    }
  }

  // Eliminar físicamente una entrega
  public async deleteDelivery(req: Request, res: Response): Promise<void> {
    try {
      const deleted = await Delivery.destroy({ where: { id: req.params.id } });
      deleted
        ? res.status(200).json({ message: "Entrega eliminada correctamente" })
        : res.status(404).json({ message: "Entrega no encontrada" });
    } catch (error) {
      res.status(500).json({ message: "Error al eliminar la entrega", error });
    }
  }

  // Eliminación lógica (cambia status a INACTIVE)
  public async deleteDeliveryAdv(req: Request, res: Response): Promise<void> {
    try {
      const delivery = await Delivery.findByPk(req.params.id);
      if (!delivery) {
        res.status(404).json({ message: "Entrega no encontrada" });
        return;
      }

      await delivery.update({ status: "INACTIVE" });
      res.status(200).json({ message: "Entrega desactivada correctamente" });
    } catch (error) {
      res.status(500).json({ message: "Error al desactivar la entrega", error });
    }
  }
}
