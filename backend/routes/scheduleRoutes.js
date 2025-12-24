import express from 'express';
import {
  getAllSchedules,
  getScheduleById,
  createSchedule,
  updateSchedule,
  deleteSchedule,
  searchSchedules,
  getDashboardStats
} from '../controllers/scheduleController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

// Tất cả routes đều cần authentication
router.use(protect);

// Routes
router.get('/', getAllSchedules);
router.get('/stats/dashboard', getDashboardStats);
router.get('/search', searchSchedules);
router.get('/:id', getScheduleById);
router.post('/', createSchedule);
router.put('/:id', updateSchedule);
router.delete('/:id', deleteSchedule);

export default router;
