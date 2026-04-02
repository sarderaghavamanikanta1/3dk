import express from 'express';
import cors from 'cors';
import apiRoutes from './routes/api_routes';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// 🛡️ Strategic API Layer
app.use('/api', apiRoutes);

// Health Check
app.get('/health', (req, res) => res.json({ status: 'Operational', platform: 'Crystal Paradigm Hub' }));

app.listen(PORT, () => {
  console.log(`--- 🛡️ Crystal Paradigm Multi-Database Hub Active on Port ${PORT} ---`);
});
