import { useState } from 'react';
import { toDateTimeLocal } from '../utils/helpers';

export default function ScheduleForm({ schedule, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    title: schedule?.title || '',
    description: schedule?.description || '',
    startTime: schedule?.startTime ? toDateTimeLocal(schedule.startTime) : '',
    endTime: schedule?.endTime ? toDateTimeLocal(schedule.endTime) : '',
    priority: schedule?.priority || 'Trung bình',
    status: schedule?.status || 'Chưa hoàn thành',
    category: schedule?.category || 'Công việc',
    isRecurring: schedule?.isRecurring || false,
    recurringType: schedule?.recurringType || 'daily',
    recurringEndDate: schedule?.recurringEndDate ? toDateTimeLocal(schedule.recurringEndDate) : '',
    tags: schedule?.tags?.join(', ') || ''
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Convert tags string to array
    const submitData = {
      ...formData,
      tags: formData.tags.split(',').map(tag => tag.trim()).filter(tag => tag)
    };
    
    onSubmit(submitData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center p-4 z-50">
      <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-6 text-white">
            {schedule ? 'Chỉnh sửa lịch trình' : 'Thêm lịch trình mới'}
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Tiêu đề <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                required
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 placeholder-gray-500"
                placeholder="Nhập tiêu đề công việc..."
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Mô tả
              </label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                rows="3"
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 placeholder-gray-500"
                placeholder="Nhập mô tả chi tiết..."
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Thời gian bắt đầu <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  name="startTime"
                  value={formData.startTime}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Thời gian kết thúc <span className="text-red-500">*</span>
                </label>
                <input
                  type="datetime-local"
                  name="endTime"
                  value={formData.endTime}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Mức độ ưu tiên
                </label>
                <select
                  name="priority"
                  value={formData.priority}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                >
                  <option value="Thấp">Thấp</option>
                  <option value="Trung bình">Trung bình</option>
                  <option value="Cao">Cao</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Trạng thái
                </label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                >
                  <option value="Chưa hoàn thành">Chưa hoàn thành</option>
                  <option value="Đang thực hiện">Đang thực hiện</option>
                  <option value="Đã hoàn thành">Đã hoàn thành</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">
                  Danh mục
                </label>
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 placeholder-gray-500"
                  placeholder="Công việc, Cá nhân..."
                />
              </div>
            </div>

            {/* Recurring Tasks Section */}
            <div className="border-t border-gray-700 pt-4">
              <div className="flex items-center mb-4">
                <input
                  type="checkbox"
                  name="isRecurring"
                  checked={formData.isRecurring}
                  onChange={handleChange}
                  className="w-4 h-4 text-yellow-600 bg-gray-900 border-gray-600 rounded focus:ring-yellow-600"
                />
                <label className="ml-2 text-sm font-medium text-gray-300">
                  🔄 Công việc lặp lại
                </label>
              </div>

              {formData.isRecurring && (
                <div className="space-y-4 pl-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-2">
                      Tần suất lặp lại
                    </label>
                    <div className="space-y-2">
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="recurringType"
                          value="daily"
                          checked={formData.recurringType === 'daily'}
                          onChange={handleChange}
                          className="w-4 h-4 text-yellow-600 bg-gray-900 border-gray-600 focus:ring-yellow-600"
                        />
                        <span className="ml-2 text-sm text-gray-300">Hàng ngày</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="recurringType"
                          value="weekly"
                          checked={formData.recurringType === 'weekly'}
                          onChange={handleChange}
                          className="w-4 h-4 text-yellow-600 bg-gray-900 border-gray-600 focus:ring-yellow-600"
                        />
                        <span className="ml-2 text-sm text-gray-300">Hàng tuần</span>
                      </label>
                      <label className="flex items-center">
                        <input
                          type="radio"
                          name="recurringType"
                          value="monthly"
                          checked={formData.recurringType === 'monthly'}
                          onChange={handleChange}
                          className="w-4 h-4 text-yellow-600 bg-gray-900 border-gray-600 focus:ring-yellow-600"
                        />
                        <span className="ml-2 text-sm text-gray-300">Hàng tháng</span>
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">
                      Ngày kết thúc lặp lại
                    </label>
                    <input
                      type="date"
                      name="recurringEndDate"
                      value={formData.recurringEndDate}
                      onChange={handleChange}
                      className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
                    />
                    <p className="text-xs text-gray-500 mt-1">Để trống nếu lặp vô thời hạn</p>
                  </div>
                </div>
              )}
            </div>

            {/* Tags */}
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">
                Tags
              </label>
              <input
                type="text"
                name="tags"
                value={formData.tags}
                onChange={handleChange}
                className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600 placeholder-gray-500"
                placeholder="VD: công việc, khẩn cấp, dự án (cách nhau bởi dấu phẩy)"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="submit"
                className="flex-1 bg-gradient-to-r from-yellow-600 to-yellow-700 text-white py-2 px-4 rounded-lg hover:from-yellow-700 hover:to-yellow-800 transition-all font-medium shadow-lg"
              >
                {schedule ? 'Cập nhật' : 'Thêm mới'}
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-gray-700 text-gray-300 py-2 px-4 rounded-lg hover:bg-gray-600 transition-all font-medium border border-gray-600"
              >
                Hủy
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
