import { Request, Response } from "express";
import { Payment, PaymentI } from "../../models/commercials/Payment";

export class PaymentController {
  // Obtener todos los pagos
  public async getAllPayments(req: Request, res: Response) {
    try {
      const payments = await Payment.findAll({ where: { status: "ACTIVE" } });
      res.status(200).json(payments);
    } catch (error: any) {
      res.status(500).json({ message: "Error al obtener los pagos", error: error.message });
    }
  }

  // Obtener un pago por ID
  public async getPaymentById(req: Request, res: Response) {
    try {
      const payment = await Payment.findByPk(req.params.id);
      if (!payment) return res.status(404).json({ message: "Pago no encontrado" });
      res.status(200).json(payment);
    } catch (error: any) {
      res.status(500).json({ message: "Error al obtener el pago", error: error.message });
    }
  }

  // Crear un pago
  public async createPayment(req: Request, res: Response) {
    try {
      const newPayment: PaymentI = req.body;
      const payment = await Payment.create(newPayment);
      res.status(201).json(payment);
    } catch (error: any) {
      res.status(500).json({ message: "Error al crear el pago", error: error.message });
    }
  }

  // Actualizar un pago
  public async updatePayment(req: Request, res: Response) {
    try {
      const payment = await Payment.findByPk(req.params.id);
      if (!payment) return res.status(404).json({ message: "Pago no encontrado" });

      await payment.update(req.body);
      res.status(200).json(payment);
    } catch (error: any) {
      res.status(500).json({ message: "Error al actualizar el pago", error: error.message });
    }
  }

  // Eliminación física
  public async deletePayment(req: Request, res: Response) {
    try {
      const payment = await Payment.findByPk(req.params.id);
      if (!payment) return res.status(404).json({ message: "Pago no encontrado" });

      await payment.destroy();
      res.status(200).json({ message: "Pago eliminado permanentemente" });
    } catch (error: any) {
      res.status(500).json({ message: "Error al eliminar el pago", error: error.message });
    }
  }

  // Eliminación lógica
  public async deletePaymentAdv(req: Request, res: Response) {
    try {
      const payment = await Payment.findByPk(req.params.id);
      if (!payment) return res.status(404).json({ message: "Pago no encontrado" });

      payment.status = "INACTIVE";
      await payment.save();

      res.status(200).json({ message: "Pago desactivado correctamente" });
    } catch (error: any) {
      res.status(500).json({ message: "Error al desactivar el pago", error: error.message });
    }
  }
}
