import mongoose, { Schema, Document } from 'mongoose';

export interface IToken extends Document {
  user: mongoose.Types.ObjectId;
  token: string;
  type: 'verify' | 'reset' | 'refresh';
  expiresAt: Date;
}

const TokenSchema: Schema = new Schema({
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  token: { type: String, required: true },
  type: { type: String, enum: ['verify', 'reset', 'refresh'], required: true },
  expiresAt: { type: Date, required: true }
});

TokenSchema.index({ expiresAt: 1 }, { expireAfterSeconds: 0 });

export default mongoose.model<IToken>('Token', TokenSchema);
