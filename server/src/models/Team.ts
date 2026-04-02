import mongoose from 'mongoose';

const TeamMemberSchema = new mongoose.Schema({
  name: { type: String, required: true },
  role: { type: String, required: true },
  team: { 
    type: String, 
    required: true, 
    enum: ['lithium', 'supercapacitor', 'materials', 'frontend'] 
  },
  lastDiscovery: { type: String },
  contributions: { type: Number, default: 0 },
  joinedDate: { type: Date, default: Date.now }
});

export const TeamMember = mongoose.model('TeamMember', TeamMemberSchema);

const TeamLogSchema = new mongoose.Schema({
  team: { 
    type: String, 
    required: true, 
    enum: ['lithium', 'supercapacitor', 'materials', 'frontend'] 
  },
  action: { type: String, required: true },
  details: { type: String },
  timestamp: { type: Date, default: Date.now }
});

export const TeamLog = mongoose.model('TeamLog', TeamLogSchema);
