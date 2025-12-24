import { useState } from 'react';
import { format, startOfWeek, addDays, isSameDay, addWeeks, subWeeks } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function WeekView({ schedules, onScheduleClick }) {
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const weekStart = startOfWeek(currentDate, { weekStartsOn: 1 }); // Bắt đầu từ thứ 2
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  const getSchedulesForDay = (day) => {
    return schedules.filter(schedule => 
      isSameDay(new Date(schedule.startTime), day)
    );
  };

  const handlePrevWeek = () => setCurrentDate(subWeeks(currentDate, 1));
  const handleNextWeek = () => setCurrentDate(addWeeks(currentDate, 1));
  const handleToday = () => setCurrentDate(new Date());

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Cao': return 'bg-red-500';
      case 'Trung bình': return 'bg-yellow-500';
      case 'Thấp': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Đã hoàn thành': return 'border-green-500';
      case 'Đang thực hiện': return 'border-blue-500';
      case 'Chưa hoàn thành': return 'border-gray-300';
      default: return 'border-gray-300';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">
          📅 Tuần: {format(weekStart, 'dd/MM')} - {format(addDays(weekStart, 6), 'dd/MM/yyyy')}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handlePrevWeek}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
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
            onClick={handleNextWeek}
            className="px-4 py-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Week Grid */}
      <div className="grid grid-cols-7 gap-2">
        {weekDays.map((day, index) => {
          const daySchedules = getSchedulesForDay(day);
          const isToday = isSameDay(day, new Date());

          return (
            <div
              key={index}
              className={`border rounded-lg p-3 min-h-[200px] ${
                isToday ? 'bg-blue-50 border-blue-300' : 'bg-gray-50 border-gray-200'
              }`}
            >
              {/* Day Header */}
              <div className="text-center mb-3">
                <div className="text-xs text-gray-500 uppercase">
                  {format(day, 'EEE', { locale: vi })}
                </div>
                <div className={`text-lg font-bold ${isToday ? 'text-blue-600' : 'text-gray-800'}`}>
                  {format(day, 'd')}
                </div>
              </div>

              {/* Schedules */}
              <div className="space-y-2">
                {daySchedules.length === 0 ? (
                  <p className="text-xs text-gray-400 text-center mt-4">Không có lịch</p>
                ) : (
                  daySchedules.map((schedule) => (
                    <div
                      key={schedule._id}
                      onClick={() => onScheduleClick(schedule)}
                      className={`p-2 rounded-lg border-l-4 ${getStatusColor(schedule.status)} bg-white cursor-pointer hover:shadow-md transition-all`}
                    >
                      <div className="flex items-start gap-2">
                        <div className={`w-2 h-2 rounded-full mt-1 ${getPriorityColor(schedule.priority)}`}></div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-gray-800 truncate">
                            {schedule.title}
                          </p>
                          <p className="text-xs text-gray-500">
                            {format(new Date(schedule.startTime), 'HH:mm')}
                          </p>
                          {schedule.category && (
                            <span className="inline-block mt-1 px-2 py-0.5 bg-blue-100 text-blue-600 text-xs rounded">
                              {schedule.category}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="mt-6 flex flex-wrap gap-4 text-xs text-gray-600">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-red-500"></div>
          <span>Cao</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
          <span>Trung bình</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-green-500"></div>
          <span>Thấp</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-l-4 border-green-500"></div>
          <span>Hoàn thành</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-l-4 border-blue-500"></div>
          <span>Đang thực hiện</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 border-l-4 border-gray-300"></div>
          <span>Chưa bắt đầu</span>
        </div>
      </div>
    </div>
  );
}
