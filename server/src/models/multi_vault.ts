import mongoose from 'mongoose';

// 🧪 Material Research Schema (Predictions)
const PredictionSchema = new mongoose.Schema({
  chemicalName: { type: String, required: true },
  predictedValue: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  components: [String],
  featuresExtracted: Number,
  researcher: {
    name: String,
    picture: String
  },
  scienceEngineVersion: { type: String, default: '1.0.0-XGBoost' }
});

export const getPredictionModel = (connection: mongoose.Connection) => connection.model('Prediction', PredictionSchema);

// 🛡️ Identity Vault Schema (Researchers / Users)
const ResearcherSchema = new mongoose.Schema({
  googleId: { type: String, unique: true, sparse: true },
  githubId: { type: String, unique: true, sparse: true },
  username: { type: String, unique: true, sparse: true, trim: true },
  password: { type: String }, // Hashed password for standard login
  name: { type: String, default: 'Staff Scientist' },
  email: { type: String, trim: true },
  picture: { type: String, default: '' },
  role: { type: String, default: 'Researcher' },
  lastSeen: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

export const getResearcherModel = (connection: mongoose.Connection) => {
  // Use existing model if it exists to avoid re-compilation issues
  return connection.models.Researcher || connection.model('Researcher', ResearcherSchema);
};

// 📩 Communication Vault Schema (Inquiries)
const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  organization: String,
  message: { type: String, required: true },
  type: { type: String, enum: ['partnership', 'research', 'general'], default: 'general' },
  timestamp: { type: Date, default: Date.now }
});

export const getMessageModel = (connection: mongoose.Connection) => connection.model('Message', MessageSchema);

// 📋 Operations Log Schema
const TeamLogSchema = new mongoose.Schema({
  action: { type: String, required: true },
  details: String,
  timestamp: { type: Date, default: Date.now }
});

export const getTeamLogModel = (connection: mongoose.Connection) => connection.model('TeamLog', TeamLogSchema);

// 👥 Team Structure Schema
const TeamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  lastDiscovery: String,
  contributions: { type: Number, default: 0 },
  joinedDate: { type: Date, default: Date.now }
});

export const getTeamMemberModel = (connection: mongoose.Connection) => connection.model('TeamMember', TeamMemberSchema);
