import express from 'express';
import { 
  authGoogle, 
  authGithub, 
  signupLocal, 
  loginLocal, 
  contactForm, 
  runPrediction, 
  getHistory 
} from '../controllers/hub_controller';

const router = express.Router();

// 🔒 Multi-Source Identity Management
router.post('/auth/google', authGoogle);
router.post('/auth/github', authGithub);
router.post('/auth/signup', signupLocal);
router.post('/auth/login', loginLocal);

// 📩 Communication Portal
router.post('/contact', contactForm);

// 🧪 Multi-Team Research Routes
router.post('/predict/:team', runPrediction);
router.get('/history/:team', getHistory);

export default router;
