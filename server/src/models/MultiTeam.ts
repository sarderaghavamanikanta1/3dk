import mongoose from 'mongoose';

const PredictionSchema = new mongoose.Schema({
  chemicalName: { type: String, required: true },
  predictedValue: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
  components: [String],
  featuresExtracted: Number,
  researcher: {
    name: String,
    picture: String
  }
});

// We export a function that creates a model on a specific connection
export const getPredictionModel = (connection: mongoose.Connection) => {
  return connection.model('Prediction', PredictionSchema);
};

const TeamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  lastDiscovery: String,
  contributions: { type: Number, default: 0 },
  joinedDate: { type: Date, default: Date.now }
});

export const getTeamMemberModel = (connection: mongoose.Connection) => {
  return connection.model('TeamMember', TeamMemberSchema);
};

const TeamLogSchema = new mongoose.Schema({
  action: { type: String, required: true },
  details: String,
  timestamp: { type: Date, default: Date.now }
});

export const getTeamLogModel = (connection: mongoose.Connection) => {
  return connection.model('TeamLog', TeamLogSchema);
};
const ResearcherSchema = new mongoose.Schema({
  googleId: { type: String, required: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  picture: String,
  lastSeen: { type: Date, default: Date.now }
});
const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ['partnership', 'research', 'general'], default: 'general' },
  timestamp: { type: Date, default: Date.now }
});

export const getMessageModel = (connection: mongoose.Connection) => {
  return connection.model('Message', MessageSchema);
};

export const getResearcherModel = (connection: mongoose.Connection) => {
  return connection.model('Researcher', ResearcherSchema);
};
