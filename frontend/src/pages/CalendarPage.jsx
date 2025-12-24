import { useState, useEffect } from 'react';
import Calendar from '../components/Calendar';
import ScheduleList from '../components/ScheduleList';
import ScheduleForm from '../components/ScheduleForm';
import AddScheduleButton from '../components/AddScheduleButton';
import { scheduleAPI } from '../services/api';
import { toast } from 'react-toastify';

export default function CalendarPage() {
  const [schedules, setSchedules] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showForm, setShowForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadSchedules();
  }, []);

  const loadSchedules = async () => {
    try {
      setLoading(true);
      const data = await scheduleAPI.getAll();
      setSchedules(data);
    } catch (err) {
      toast.error('Không thể tải dữ liệu');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddSchedule = async (data) => {
    try {
      setLoading(true);
      await scheduleAPI.create(data);
      setShowForm(false);
      await loadSchedules();
      toast.success('Thêm lịch trình thành công!');
    } catch (err) {
      toast.error('Không thể thêm lịch trình');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateSchedule = async (data) => {
    try {
      setLoading(true);
      await scheduleAPI.update(editingSchedule._id, data);
      setShowForm(false);
      setEditingSchedule(null);
      await loadSchedules();
      toast.success('Cập nhật thành công!');
    } catch (err) {
      toast.error('Không thể cập nhật');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleEditSchedule = (schedule) => {
    setEditingSchedule(schedule);
    setShowForm(true);
  };

  const handleCancelForm = () => {
    setShowForm(false);
    setEditingSchedule(null);
  };

  // Lọc schedules theo ngày được chọn
  const schedulesForSelectedDate = schedules.filter(schedule => {
    const scheduleDate = new Date(schedule.startTime);
    return (
      scheduleDate.getDate() === selectedDate.getDate() &&
      scheduleDate.getMonth() === selectedDate.getMonth() &&
      scheduleDate.getFullYear() === selectedDate.getFullYear()
    );
  });

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">📅 Lịch tháng</h1>
        <AddScheduleButton
          onClick={() => {
            setEditingSchedule(null);
            setShowForm(true);
          }}
          disabled={loading}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Calendar */}
        <div className="lg:col-span-2">
          <Calendar
            schedules={schedules}
            selectedDate={selectedDate}
            onDateSelect={setSelectedDate}
          />
        </div>

        {/* Schedule List for Selected Date */}
        <div className="lg:col-span-1">
          <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl p-4 sticky top-6">
            <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <span className="text-yellow-500">📋</span>
              Lịch trình ngày {selectedDate.getDate()}/{selectedDate.getMonth() + 1}
            </h2>
            {loading ? (
              <div className="text-center py-8 text-gray-400">
                <svg className="animate-spin h-8 w-8 mx-auto mb-2" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Đang tải...
              </div>
            ) : schedulesForSelectedDate.length > 0 ? (
              <div className="space-y-3 max-h-[600px] overflow-y-auto">
                {schedulesForSelectedDate.map(schedule => (
                  <div
                    key={schedule._id}
                    className="bg-gray-900 border border-gray-700 rounded-lg p-3 hover:border-yellow-600 transition-all cursor-pointer"
                    onClick={() => handleEditSchedule(schedule)}
                  >
                    <h3 className="font-semibold text-white mb-1">{schedule.title}</h3>
                    <p className="text-sm text-gray-400 mb-2">
                      {new Date(schedule.startTime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                      {' - '}
                      {new Date(schedule.endTime).toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })}
                    </p>
                    <div className="flex items-center gap-2">
                      <span className={`text-xs px-2 py-1 rounded ${
                        schedule.priority === 'Cao' 
                          ? 'bg-red-900 text-red-300 border border-red-700' 
                          : schedule.priority === 'Trung bình'
                          ? 'bg-yellow-900 text-yellow-300 border border-yellow-700'
                          : 'bg-green-900 text-green-300 border border-green-700'
                      }`}>
                        {schedule.priority}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded ${
                        schedule.status === 'Đã hoàn thành'
                          ? 'bg-green-900 text-green-300 border border-green-700'
                          : schedule.status === 'Đang thực hiện'
                          ? 'bg-blue-900 text-blue-300 border border-blue-700'
                          : 'bg-gray-700 text-gray-300 border border-gray-600'
                      }`}>
                        {schedule.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <svg className="w-16 h-16 mx-auto text-gray-600 mb-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p className="text-gray-400">Không có lịch trình nào</p>
                <p className="text-gray-500 text-sm mt-1">Chọn ngày khác hoặc thêm mới</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {showForm && (
        <ScheduleForm
          schedule={editingSchedule}
          onSubmit={editingSchedule ? handleUpdateSchedule : handleAddSchedule}
          onCancel={handleCancelForm}
        />
      )}
    </div>
  );
}
