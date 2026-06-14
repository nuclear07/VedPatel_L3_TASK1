import InventoryItem from '../models/InventoryItem';
import { sendEmail } from './email';

export async function deductIngredients(ingredients: string[]) {
  const updates: Array<Promise<void>> = [];
  for (const name of ingredients) {
    updates.push((async () => {
      const item = await InventoryItem.findOne({ name });
      if (!item) return;
      item.stock = Math.max(0, item.stock - 1);
      await item.save();
      if (item.stock <= item.threshold) {
        // notify admin
        const adminEmail = process.env.ADMIN_EMAIL;
        if (adminEmail) {
          await sendEmail(adminEmail, `Low stock: ${item.name}`, `<p>Item ${item.name} stock is low (${item.stock}). Threshold ${item.threshold}.</p>`);
        }
      }
    })());
  }
  await Promise.all(updates);
}
