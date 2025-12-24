import { formatDateTime, getPriorityColor, getStatusColor } from '../utils/helpers';

export default function ScheduleList({ schedules, onEdit, onDelete }) {
  if (schedules.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-800 border border-gray-700 rounded-lg shadow-xl">
        <svg className="mx-auto h-12 w-12 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="mt-4 text-gray-300 text-lg">Chưa có lịch trình nào</p>
        <p className="text-gray-500 text-sm">Nhấn nút "Thêm lịch trình" để bắt đầu</p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {schedules.map(schedule => (
        <div
          key={schedule._id}
          className="bg-gray-800 border border-gray-700 rounded-lg shadow-lg hover:shadow-xl transition-shadow p-4 border-l-4 border-l-yellow-600"
        >
          <div className="flex justify-between items-start">
            <div className="flex-1">
              <h3 className="text-lg font-semibold text-white mb-1">
                {schedule.title}
              </h3>
              
              {schedule.description && (
                <p className="text-gray-400 text-sm mb-2 line-clamp-2">
                  {schedule.description}
                </p>
              )}

              <div className="flex flex-wrap gap-2 mb-2">
                <span className={`px-2 py-1 rounded text-xs font-medium border ${getPriorityColor(schedule.priority)}`}>
                  {schedule.priority}
                </span>
                <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(schedule.status)}`}>
                  {schedule.status}
                </span>
                {schedule.category && (
                  <span className="px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-800 border border-purple-300">
                    {schedule.category}
                  </span>
                )}
                {schedule.isRecurring && (
                  <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-800 border border-blue-300 flex items-center gap-1">
                    <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    {schedule.parentScheduleId ? 'Lặp lại' : `Lặp lại (${schedule.recurringType === 'daily' ? 'Hàng ngày' : schedule.recurringType === 'weekly' ? 'Hàng tuần' : 'Hàng tháng'})`}
                  </span>
                )}
              </div>

              <div className="flex items-center gap-4 text-sm text-gray-400">
                <div className="flex items-center gap-1">
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span>{formatDateTime(schedule.startTime)}</span>
                </div>
                <span>→</span>
                <span>{formatDateTime(schedule.endTime)}</span>
              </div>
            </div>

            <div className="flex gap-2 ml-4">
              <button
                onClick={() => onEdit(schedule)}
                className="p-2 text-yellow-500 hover:bg-gray-700 rounded-lg transition-colors"
                title="Chỉnh sửa"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              </button>
              <button
                onClick={() => onDelete(schedule)}
                className="p-2 text-red-400 hover:bg-gray-700 rounded-lg transition-colors"
                title="Xóa"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
