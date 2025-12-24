import { useState } from 'react';
import { isSameDay, getStartOfMonth, getEndOfMonth } from '../utils/helpers';

export default function Calendar({ schedules, selectedDate, onDateSelect }) {
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const getDaysInMonth = () => {
    const start = getStartOfMonth(currentMonth);
    const end = getEndOfMonth(currentMonth);
    const days = [];
    
    // Lấy ngày đầu tuần của tuần chứa ngày 1
    const startDay = new Date(start);
    startDay.setDate(start.getDate() - start.getDay() + (start.getDay() === 0 ? -6 : 1));
    
    // Tạo mảng các ngày
    const currentDate = new Date(startDay);
    while (currentDate <= end || currentDate.getDay() !== 1) {
      days.push(new Date(currentDate));
      currentDate.setDate(currentDate.getDate() + 1);
    }
    
    return days;
  };

  const getSchedulesForDay = (day) => {
    return schedules.filter(schedule => 
      isSameDay(new Date(schedule.startTime), day)
    );
  };

  const previousMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1));
  };

  const nextMonth = () => {
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1));
  };

  const goToToday = () => {
    const today = new Date();
    setCurrentMonth(today);
    onDateSelect(today);
  };

  const days = getDaysInMonth();
  const today = new Date();

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl p-4">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-white">
          Tháng {currentMonth.getMonth() + 1}/{currentMonth.getFullYear()}
        </h2>
        <div className="flex gap-2">
          <button
            onClick={goToToday}
            className="px-3 py-1 text-sm bg-yellow-600 text-white rounded hover:bg-yellow-700 transition-colors shadow-md"
          >
            Hôm nay
          </button>
          <button
            onClick={previousMonth}
            className="p-2 hover:bg-gray-700 text-gray-300 rounded transition-colors"
            title="Tháng trước"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={nextMonth}
            className="p-2 hover:bg-gray-700 text-gray-300 rounded transition-colors"
            title="Tháng sau"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1">
        {['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'].map(day => (
          <div key={day} className="text-center text-sm font-semibold text-gray-400 py-2">
            {day}
          </div>
        ))}

        {days.map((day, index) => {
          const daySchedules = getSchedulesForDay(day);
          const isToday = isSameDay(day, today);
          const isSelected = selectedDate && isSameDay(day, selectedDate);
          const isCurrentMonth = day.getMonth() === currentMonth.getMonth();

          return (
            <div
              key={index}
              onClick={() => onDateSelect(day)}
              className={`
                min-h-[80px] p-2 border rounded cursor-pointer transition-colors
                ${isToday ? 'border-yellow-600 bg-yellow-900 bg-opacity-20' : 'border-gray-700'}
                ${isSelected ? 'ring-2 ring-yellow-600' : ''}
                ${!isCurrentMonth ? 'bg-gray-900 text-gray-600' : 'hover:bg-gray-700'}
              `}
            >
              <div className={`text-sm font-medium mb-1 ${isToday ? 'text-yellow-500' : 'text-gray-300'}`}>
                {day.getDate()}
              </div>
              
              {daySchedules.length > 0 && (
                <div className="space-y-1">
                  {daySchedules.slice(0, 2).map(schedule => (
                    <div
                      key={schedule._id}
                      className="text-xs bg-yellow-600 bg-opacity-20 border border-yellow-700 text-yellow-400 px-1 py-0.5 rounded truncate"
                      title={schedule.title}
                    >
                      {schedule.title}
                    </div>
                  ))}
                  {daySchedules.length > 2 && (
                    <div className="text-xs text-gray-500">
                      +{daySchedules.length - 2} khác
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
