import mongoose, { Schema, Document } from 'mongoose';

export type OrderStatus = 'received' | 'in_kitchen' | 'sent_to_delivery' | 'delivered';

export interface IPizzaSelection {
  base: string;
  sauce: string;
  cheese: string;
  veggies: string[];
  meats?: string[];
}

export interface IOrder extends Document {
  user: mongoose.Types.ObjectId;
  selection: IPizzaSelection;
  price: number;
  status: OrderStatus;
  razorpayOrderId?: string;
  razorpayPaymentId?: string;
  createdAt: Date;
}

const PizzaSchema: Schema = new Schema({
  base: String,
  sauce: String,
  cheese: String,
  veggies: [String],
  meats: [String]
});

const OrderSchema: Schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  selection: { type: PizzaSchema, required: true },
  price: { type: Number, required: true },
  status: { type: String, enum: ['received', 'in_kitchen', 'sent_to_delivery', 'delivered'], default: 'received' },
  razorpayOrderId: String,
  razorpayPaymentId: String,
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IOrder>('Order', OrderSchema);
