import { useState, useEffect } from 'react';
import ScheduleList from '../components/ScheduleList';
import ScheduleForm from '../components/ScheduleForm';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import StatsCards from '../components/StatsCards';
import AddScheduleButton from '../components/AddScheduleButton';
import { scheduleAPI } from '../services/api';
import { getStartOfWeek, getEndOfWeek, getStartOfMonth, getEndOfMonth } from '../utils/helpers';
import { toast } from 'react-toastify';

export default function Home() {
  const [schedules, setSchedules] = useState([]);
  const [filteredSchedules, setFilteredSchedules] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [loading, setLoading] = useState(false);
  const [filters, setFilters] = useState({
    status: '',
    priority: '',
    view: 'all'
  });
  const [searchKeyword, setSearchKeyword] = useState('');

  useEffect(() => {
    loadSchedules();
  }, []);

  useEffect(() => {
    applyFilters();
    // eslint-disable-next-line
  }, [schedules, filters, searchKeyword]);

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

  const applyFilters = () => {
    let filtered = [...schedules];

    if (searchKeyword) {
      const keyword = searchKeyword.toLowerCase();
      filtered = filtered.filter(schedule =>
        schedule.title.toLowerCase().includes(keyword) ||
        (schedule.description && schedule.description.toLowerCase().includes(keyword))
      );
    }

    if (filters.status) {
      filtered = filtered.filter(s => s.status === filters.status);
    }

    if (filters.priority) {
      filtered = filtered.filter(s => s.priority === filters.priority);
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    switch (filters.view) {
      case 'today': {
        filtered = filtered.filter(s => {
          const scheduleDate = new Date(s.startTime);
          scheduleDate.setHours(0, 0, 0, 0);
          return scheduleDate.getTime() === today.getTime();
        });
        break;
      }
      case 'week': {
        const weekStart = getStartOfWeek(today);
        const weekEnd = getEndOfWeek(today);
        filtered = filtered.filter(s => {
          const scheduleDate = new Date(s.startTime);
          return scheduleDate >= weekStart && scheduleDate <= weekEnd;
        });
        break;
      }
      case 'month': {
        const monthStart = getStartOfMonth(today);
        const monthEnd = getEndOfMonth(today);
        filtered = filtered.filter(s => {
          const scheduleDate = new Date(s.startTime);
          return scheduleDate >= monthStart && scheduleDate <= monthEnd;
        });
        break;
      }
      default:
        break;
    }

    setFilteredSchedules(filtered);
  };

  const handleSearch = async (keyword) => {
    setSearchKeyword(keyword);
    if (keyword.trim()) {
      try {
        const results = await scheduleAPI.search(keyword);
        setSchedules(results);
      } catch (err) {
        console.error('Lỗi tìm kiếm:', err);
      }
    } else {
      loadSchedules();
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
      
      // Kiểm tra nếu là parent recurring schedule
      const isParent = editingSchedule.isRecurring && !editingSchedule.parentScheduleId;
      let updateType = 'single';
      
      if (isParent) {
        const choice = window.confirm(
          'Lịch trình này là lịch lặp lại.\n\n' +
          'Nhấn OK để cập nhật TOÀN BỘ chuỗi lịch lặp lại\n' +
          'Nhấn Cancel để chỉ cập nhật lịch này'
        );
        updateType = choice ? 'all' : 'single';
      }
      
      await scheduleAPI.update(editingSchedule._id, data, updateType);
      setShowForm(false);
      setEditingSchedule(null);
      await loadSchedules();
      
      const successMessage = updateType === 'all'
        ? 'Cập nhật toàn bộ chuỗi lặp lại thành công!'
        : 'Cập nhật thành công!';
      toast.success(successMessage);
    } catch (err) {
      toast.error('Không thể cập nhật');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteSchedule = async (schedule) => {
    // Kiểm tra nếu là recurring schedule (parent hoặc instance)
    const isParent = schedule.isRecurring && !schedule.parentScheduleId;
    const isInstance = schedule.isRecurring && schedule.parentScheduleId;
    
    let deleteType = 'single';
    let confirmMessage = 'Bạn có chắc chắn muốn xóa lịch trình này?';
    
    if (isParent) {
      const choice = window.confirm(
        'Lịch trình này là lịch lặp lại.\n\n' +
        'Nhấn OK để xóa TOÀN BỘ chuỗi lịch lặp lại\n' +
        'Nhấn Cancel để chỉ xóa lịch này'
      );
      deleteType = choice ? 'all' : 'single';
      confirmMessage = choice 
        ? 'Xác nhận xóa TOÀN BỘ chuỗi lịch lặp lại?' 
        : 'Xác nhận xóa chỉ lịch trình này?';
      
      if (!window.confirm(confirmMessage)) {
        return;
      }
    } else if (isInstance) {
      if (!window.confirm('Xóa lịch trình này trong chuỗi lặp lại?')) {
        return;
      }
    } else {
      if (!window.confirm(confirmMessage)) {
        return;
      }
    }
    
    try {
      setLoading(true);
      await scheduleAPI.delete(schedule._id, deleteType);
      await loadSchedules();
      
      const successMessage = deleteType === 'all'
        ? 'Xóa toàn bộ chuỗi lịch lặp lại thành công!'
        : 'Xóa thành công!';
      toast.success(successMessage);
    } catch (err) {
      toast.error('Không thể xóa');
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
      {/* Search Bar */}
      <div className="mb-6">
        <SearchBar onSearch={handleSearch} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <aside className="lg:col-span-1 space-y-6">
          <FilterBar filters={filters} onFilterChange={setFilters} />
          
          <AddScheduleButton
            onClick={() => {
              setEditingSchedule(null);
              setShowForm(true);
            }}
            disabled={loading}
          />

          <StatsCards schedules={schedules} filteredSchedules={filteredSchedules} />
        </aside>

        {/* Main Area - Schedule List */}
        <div className="lg:col-span-3">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-2xl font-bold text-white">📋 Danh sách lịch trình</h2>
            {loading && (
              <div className="text-gray-400 text-sm flex items-center gap-2">
                <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                </svg>
                Đang tải...
              </div>
            )}
          </div>
          <ScheduleList
            schedules={filteredSchedules}
            onEdit={handleEditSchedule}
            onDelete={handleDeleteSchedule}
          />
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
