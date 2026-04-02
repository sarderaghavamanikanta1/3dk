import mongoose, { Schema, Document } from 'mongoose';

export interface IPrediction extends Document {
  chemicalName: string;
  predictedValue: string;
  components: string[];
  featuresExtracted: number;
  timestamp: Date;
}

const PredictionSchema: Schema = new Schema({
  chemicalName: { type: String, required: true },
  predictedValue: { type: String, required: true },
  components: { type: [String], default: [] },
  featuresExtracted: { type: Number, default: 0 },
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model<IPrediction>('Prediction', PredictionSchema);
