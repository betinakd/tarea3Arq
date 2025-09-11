import { Request, Response, NextFunction } from 'express';
import { OrderService } from '../services/orderService';
import { Order } from '../models/Order';

const orderService = new OrderService();

export const getOrders = async (req: Request, res: Response, next: NextFunction) => {
  const orders = await orderService.getOrders();
  res.status(200).json(orders);
};

export const getOrder = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const order = await orderService.getOrder(id);
  res.status(200).json(order);
};

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  const orderData: Order = req.body;
  const newOrder = await orderService.createOrder(orderData);
  res.status(201).json(newOrder);
};

export const updateOrder = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  const updates: Order = req.body;
  const updatedOrder = await orderService.updateOrder(id, updates);
  res.status(200).json(updatedOrder);
};

export const deleteOrder = async (req: Request, res: Response, next: NextFunction) => {
  const { id } = req.params;
  await orderService.deleteOrder(id);
  res.status(204).send();
};