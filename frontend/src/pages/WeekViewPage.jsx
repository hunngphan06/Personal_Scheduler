import { useState, useEffect } from 'react';
import WeekView from '../components/WeekView';
import ScheduleForm from '../components/ScheduleForm';
import AddScheduleButton from '../components/AddScheduleButton';
import { scheduleAPI } from '../services/api';
import { toast } from 'react-toastify';

export default function WeekViewPage() {
  const [schedules, setSchedules] = useState([]);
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

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold text-white">📊 Xem theo tuần</h1>
        <AddScheduleButton
          onClick={() => {
            setEditingSchedule(null);
            setShowForm(true);
          }}
          disabled={loading}
        />
      </div>

      {loading ? (
        <div className="text-center py-12">
          <svg className="animate-spin h-12 w-12 mx-auto text-yellow-500 mb-4" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          <p className="text-gray-400">Đang tải...</p>
        </div>
      ) : (
        <WeekView schedules={schedules} onScheduleClick={handleEditSchedule} />
      )}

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
