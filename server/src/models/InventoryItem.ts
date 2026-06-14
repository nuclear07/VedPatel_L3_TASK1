import mongoose, { Schema, Document } from 'mongoose';
import { IngredientCategory } from '../../../shared/dist/index';

export interface IInventoryItem extends Document {
  name: string;
  category: 'base' | 'sauce' | 'cheese' | 'veggie' | 'meat';
  stock: number;
  threshold: number;
}

const InventorySchema: Schema = new Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['base', 'sauce', 'cheese', 'veggie', 'meat'], required: true },
  stock: { type: Number, required: true, default: 0 },
  threshold: { type: Number, required: true, default: 20 }
});

export default mongoose.model<IInventoryItem>('InventoryItem', InventorySchema);
