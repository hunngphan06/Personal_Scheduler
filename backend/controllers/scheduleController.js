import Schedule from '../models/Schedule.js';
import mongoose from 'mongoose';
import { generateRecurringInstances, deleteRecurringInstances, updateRecurringInstances } from '../utils/recurringUtils.js';

// Lấy tất cả lịch trình của user
export const getAllSchedules = async (req, res) => {
  try {
    const { startDate, endDate, status, priority } = req.query;
    let query = { user: req.user.id };

    // Lọc theo khoảng thời gian
    if (startDate && endDate) {
      query.startTime = {
        $gte: new Date(startDate),
        $lte: new Date(endDate)
      };
    }

    // Lọc theo trạng thái
    if (status) {
      query.status = status;
    }

    // Lọc theo mức độ ưu tiên
    if (priority) {
      query.priority = priority;
    }

    const schedules = await Schedule.find(query).sort({ startTime: 1 });
    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lấy lịch trình theo ID
export const getScheduleById = async (req, res) => {
  try {
    const schedule = await Schedule.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    if (!schedule) {
      return res.status(404).json({ message: 'Không tìm thấy lịch trình' });
    }
    res.json(schedule);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Tạo lịch trình mới
export const createSchedule = async (req, res) => {
  try {
    const scheduleData = {
      ...req.body,
      user: req.user.id
    };
    
    const schedule = new Schedule(scheduleData);
    const newSchedule = await schedule.save();
    
    // Nếu là lịch lặp lại, tạo các instances
    if (newSchedule.isRecurring) {
      const instances = generateRecurringInstances(newSchedule);
      if (instances.length > 0) {
        await Schedule.insertMany(instances);
      }
    }
    
    res.status(201).json(newSchedule);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Cập nhật lịch trình
export const updateSchedule = async (req, res) => {
  try {
    const { updateType } = req.query; // 'single' hoặc 'all'
    
    // Tìm schedule hiện tại
    const currentSchedule = await Schedule.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!currentSchedule) {
      return res.status(404).json({ message: 'Không tìm thấy lịch trình' });
    }
    
    // Cập nhật schedule hiện tại
    const schedule = await Schedule.findOneAndUpdate(
      { _id: req.params.id, user: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    
    // Nếu là parent schedule và updateType = 'all', cập nhật tất cả instances
    if (updateType === 'all' && !currentSchedule.parentScheduleId) {
      await updateRecurringInstances(req.params.id, req.body, Schedule);
      
      // Nếu thay đổi recurring settings, xóa các instances cũ và tạo mới
      if (req.body.isRecurring !== undefined || req.body.recurringType || req.body.recurringEndDate) {
        await deleteRecurringInstances(req.params.id, Schedule);
        
        if (schedule.isRecurring) {
          const instances = generateRecurringInstances(schedule);
          if (instances.length > 0) {
            await Schedule.insertMany(instances);
          }
        }
      }
    }
    
    res.json(schedule);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

// Xóa lịch trình
export const deleteSchedule = async (req, res) => {
  try {
    const { deleteType } = req.query; // 'single' hoặc 'all'
    
    // Tìm schedule cần xóa
    const schedule = await Schedule.findOne({
      _id: req.params.id,
      user: req.user.id
    });
    
    if (!schedule) {
      return res.status(404).json({ message: 'Không tìm thấy lịch trình' });
    }
    
    // Nếu deleteType = 'all' và là parent schedule, xóa tất cả instances
    if (deleteType === 'all' && !schedule.parentScheduleId) {
      await deleteRecurringInstances(req.params.id, Schedule);
    }
    
    // Xóa schedule hiện tại
    await Schedule.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id
    });
    
    const message = deleteType === 'all' 
      ? 'Đã xóa toàn bộ chuỗi lịch trình lặp lại'
      : 'Đã xóa lịch trình thành công';
    
    res.json({ message });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Tìm kiếm lịch trình
export const searchSchedules = async (req, res) => {
  try {
    const { keyword } = req.query;
    if (!keyword) {
      return res.status(400).json({ message: 'Vui lòng nhập từ khóa tìm kiếm' });
    }

    const schedules = await Schedule.find({
      user: req.user.id,
      $text: { $search: keyword }
    }).sort({ startTime: 1 });

    res.json(schedules);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Lấy thống kê dashboard
export const getDashboardStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const now = new Date();

    // Tổng số lịch trình
    const total = await Schedule.countDocuments({ user: userId });

    // Theo trạng thái
    const completed = await Schedule.countDocuments({ user: userId, status: 'Đã hoàn thành' });
    const inProgress = await Schedule.countDocuments({ user: userId, status: 'Đang thực hiện' });
    const pending = await Schedule.countDocuments({ user: userId, status: 'Chưa hoàn thành' });

    // Quá hạn
    const overdue = await Schedule.countDocuments({
      user: userId,
      endTime: { $lt: now },
      status: { $ne: 'Đã hoàn thành' }
    });

    // Theo priority
    const highPriority = await Schedule.countDocuments({ user: userId, priority: 'Cao' });
    const mediumPriority = await Schedule.countDocuments({ user: userId, priority: 'Trung bình' });
    const lowPriority = await Schedule.countDocuments({ user: userId, priority: 'Thấp' });

    // Theo category
    const categories = await Schedule.aggregate([
      { $match: { user: new mongoose.Types.ObjectId(userId) } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
      { $limit: 5 }
    ]);

    res.json({
      total,
      byStatus: { completed, inProgress, pending },
      overdue,
      byPriority: { high: highPriority, medium: mediumPriority, low: lowPriority },
      topCategories: categories
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
