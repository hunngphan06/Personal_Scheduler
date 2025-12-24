import mongoose from 'mongoose';

const scheduleSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  startTime: {
    type: Date,
    required: true
  },
  endTime: {
    type: Date,
    required: true
  },
  priority: {
    type: String,
    enum: ['Thấp', 'Trung bình', 'Cao'],
    default: 'Trung bình'
  },
  status: {
    type: String,
    enum: ['Chưa hoàn thành', 'Đang thực hiện', 'Đã hoàn thành'],
    default: 'Chưa hoàn thành'
  },
  category: {
    type: String,
    default: 'Công việc'
  },
  tags: [{
    type: String,
    trim: true
  }],
  isRecurring: {
    type: Boolean,
    default: false
  },
  recurringType: {
    type: String,
    enum: ['daily', 'weekly', 'monthly', null],
    default: null
  },
  recurringEndDate: {
    type: Date,
    default: null
  },
  parentScheduleId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Schedule',
    default: null
  }
}, {
  timestamps: true
});

// Index để tìm kiếm nhanh
scheduleSchema.index({ title: 'text', description: 'text' });
scheduleSchema.index({ startTime: 1 });

const Schedule = mongoose.model('Schedule', scheduleSchema);

export default Schedule;
