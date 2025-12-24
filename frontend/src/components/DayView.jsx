import { useState } from 'react';
import { format, addDays, subDays, isSameDay } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function DayView({ schedules, onScheduleClick }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const daySchedules = schedules
    .filter(schedule => isSameDay(new Date(schedule.startTime), currentDate))
    .sort((a, b) => new Date(a.startTime) - new Date(b.startTime));

  const handlePrevDay = () => setCurrentDate(subDays(currentDate, 1));
  const handleNextDay = () => setCurrentDate(addDays(currentDate, 1));
  const handleToday = () => setCurrentDate(new Date());

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Cao': return 'from-red-500 to-red-600';
      case 'Trung bình': return 'from-yellow-500 to-yellow-600';
      case 'Thấp': return 'from-green-500 to-green-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Đã hoàn thành':
        return (
          <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        );
      case 'Đang thực hiện':
        return (
          <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z" clipRule="evenodd" />
          </svg>
        );
    }
  };

  // Generate time slots (00:00 - 23:00)
  const timeSlots = Array.from({ length: 24 }, (_, i) => i);

  const getScheduleForHour = (hour) => {
    return daySchedules.filter(schedule => {
      const scheduleHour = new Date(schedule.startTime).getHours();
      return scheduleHour === hour;
    });
  };

  const isToday = isSameDay(currentDate, new Date());

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-gray-800">
            {format(currentDate, 'EEEE', { locale: vi })}
          </h2>
          <p className="text-gray-500">
            {format(currentDate, 'dd MMMM yyyy', { locale: vi })}
            {isToday && <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-600 text-xs rounded-full font-semibold">Hôm nay</span>}
          </p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={handlePrevDay}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            title="Ngày trước"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={handleToday}
            className="px-4 py-2 bg-blue-600 text-white hover:bg-blue-700 rounded-lg transition-colors font-medium"
          >
            Hôm nay
          </button>
          <button
            onClick={handleNextDay}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
            title="Ngày sau"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-90">Tổng công việc</p>
          <p className="text-3xl font-bold">{daySchedules.length}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-90">Đã hoàn thành</p>
          <p className="text-3xl font-bold">
            {daySchedules.filter(s => s.status === 'Đã hoàn thành').length}
          </p>
        </div>
        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-4 text-white">
          <p className="text-sm opacity-90">Đang thực hiện</p>
          <p className="text-3xl font-bold">
            {daySchedules.filter(s => s.status === 'Đang thực hiện').length}
          </p>
        </div>
      </div>

      {/* Timeline View */}
      <div className="max-h-[600px] overflow-y-auto border rounded-lg">
        {daySchedules.length === 0 ? (
          <div className="text-center py-20">
            <svg className="w-20 h-20 mx-auto text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <p className="text-gray-500 text-lg">Không có công việc nào trong ngày này</p>
            <p className="text-gray-400 text-sm mt-2">Hãy thêm lịch trình mới!</p>
          </div>
        ) : (
          <div className="divide-y">
            {timeSlots.map((hour) => {
              const hourSchedules = getScheduleForHour(hour);
              if (hourSchedules.length === 0) return null;

              return (
                <div key={hour} className="p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex gap-4">
                    {/* Time */}
                    <div className="w-20 flex-shrink-0">
                      <p className="text-sm font-semibold text-gray-600">
                        {String(hour).padStart(2, '0')}:00
                      </p>
                    </div>

                    {/* Schedules */}
                    <div className="flex-1 space-y-3">
                      {hourSchedules.map((schedule) => (
                        <div
                          key={schedule._id}
                          onClick={() => onScheduleClick(schedule)}
                          className={`bg-gradient-to-r ${getPriorityColor(schedule.priority)} p-4 rounded-lg shadow-md cursor-pointer hover:shadow-lg transform hover:scale-[1.02] transition-all`}
                        >
                          <div className="flex items-start justify-between text-white">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                {getStatusIcon(schedule.status)}
                                <h3 className="font-bold text-lg">{schedule.title}</h3>
                              </div>
                              {schedule.description && (
                                <p className="text-sm opacity-90 mb-2">{schedule.description}</p>
                              )}
                              <div className="flex items-center gap-4 text-xs opacity-90">
                                <span className="flex items-center gap-1">
                                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                  </svg>
                                  {format(new Date(schedule.startTime), 'HH:mm')} - {format(new Date(schedule.endTime), 'HH:mm')}
                                </span>
                                {schedule.category && (
                                  <span className="px-2 py-1 bg-white bg-opacity-20 rounded">
                                    {schedule.category}
                                  </span>
                                )}
                              </div>
                              {schedule.tags && schedule.tags.length > 0 && (
                                <div className="flex gap-1 mt-2">
                                  {schedule.tags.map((tag, idx) => (
                                    <span key={idx} className="px-2 py-0.5 bg-white bg-opacity-20 rounded text-xs">
                                      #{tag}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
