import { useState, useEffect } from 'react';
import axios from 'axios';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { toast } from 'react-toastify';

export default function StatsPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/schedules/stats/dashboard');
      console.log('Stats response:', response.data); // Debug
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
      toast.error('Không thể tải thống kê');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-blue-600"></div>
      </div>
    );
  }

  const statusData = [
    { name: 'Hoàn thành', value: stats?.byStatus?.completed || 0, color: '#10b981' },
    { name: 'Đang thực hiện', value: stats?.byStatus?.inProgress || 0, color: '#3b82f6' },
    { name: 'Chưa bắt đầu', value: stats?.byStatus?.pending || 0, color: '#f59e0b' }
  ];

  const priorityData = [
    { name: 'Cao', value: stats?.byPriority?.high || 0 },
    { name: 'Trung bình', value: stats?.byPriority?.medium || 0 },
    { name: 'Thấp', value: stats?.byPriority?.low || 0 }
  ];

  const categoryData = stats?.topCategories?.map(cat => ({
    name: cat._id || 'Khác',
    value: cat.count
  })) || [];

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981'];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-gradient-to-r from-yellow-600 via-yellow-700 to-yellow-800 rounded-2xl shadow-2xl p-8 text-white border border-yellow-700">
        <h1 className="text-4xl font-bold mb-2">📊 Thống kê</h1>
        <p className="text-yellow-100">Tổng quan về công việc của bạn</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 rounded-2xl shadow-2xl p-6 text-white transform hover:scale-105 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-1">Tổng công việc</p>
              <h3 className="text-4xl font-bold">{stats?.total || 0}</h3>
            </div>
            <div className="bg-yellow-600 bg-opacity-20 p-4 rounded-xl border border-yellow-700">
              <svg className="w-8 h-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
              </svg>
            </div>
          </div>
        </div>

        {/* Completed */}
        <div className="bg-gradient-to-br from-green-900 to-green-950 border border-green-800 rounded-2xl shadow-2xl p-6 text-white transform hover:scale-105 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-green-400 text-sm mb-1">Đã hoàn thành</p>
              <h3 className="text-4xl font-bold">{stats?.byStatus?.completed || 0}</h3>
            </div>
            <div className="bg-green-600 bg-opacity-20 p-4 rounded-xl border border-green-700">
              <svg className="w-8 h-8 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>

        {/* In Progress */}
        <div className="bg-gradient-to-br from-blue-900 to-blue-950 border border-blue-800 rounded-2xl shadow-2xl p-6 text-white transform hover:scale-105 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-400 text-sm mb-1">Đang thực hiện</p>
              <h3 className="text-4xl font-bold">{stats?.byStatus?.inProgress || 0}</h3>
            </div>
            <div className="bg-blue-600 bg-opacity-20 p-4 rounded-xl border border-blue-700">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
          </div>
        </div>

        {/* Overdue */}
        <div className="bg-gradient-to-br from-red-500 to-red-700 rounded-2xl shadow-xl p-6 text-white transform hover:scale-105 transition-all">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-red-100 text-sm mb-1">Quá hạn</p>
              <h3 className="text-4xl font-bold">{stats?.overdue || 0}</h3>
            </div>
            <div className="bg-white bg-opacity-20 p-4 rounded-xl">
              <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Status Pie Chart */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Trạng thái công việc</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-6 space-y-2">
            {statusData.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: item.color }}></div>
                  <span className="text-gray-700">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-900">{item.value}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Priority Bar Chart */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Độ ưu tiên</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={priorityData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" fill="#3b82f6" radius={[8, 8, 0, 0]} name="Số lượng" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Categories */}
      {categoryData.length > 0 && (
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Top danh mục</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={categoryData} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey="name" type="category" width={100} />
              <Tooltip />
              <Legend />
              <Bar dataKey="value" name="Số lượng" radius={[0, 8, 8, 0]}>
                {categoryData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Quick Actions */}
      <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl shadow-xl p-8 text-white">
        <h2 className="text-2xl font-bold mb-4">💡 Gợi ý</h2>
        <div className="space-y-2 text-orange-50">
          {stats?.overdue > 0 && (
            <p>• Bạn có {stats.overdue} công việc quá hạn, hãy ưu tiên xử lý chúng!</p>
          )}
          {stats?.byStatus?.pending > stats?.byStatus?.inProgress && (
            <p>• Có nhiều công việc chưa bắt đầu, hãy lên kế hoạch ngay!</p>
          )}
          {stats?.byStatus?.completed > stats?.total * 0.7 && (
            <p>• Tuyệt vời! Bạn đã hoàn thành {((stats.byStatus.completed / stats.total) * 100).toFixed(0)}% công việc!</p>
          )}
          {stats?.byPriority?.high > 5 && (
            <p>• Bạn có {stats.byPriority.high} công việc độ ưu tiên cao cần chú ý!</p>
          )}
        </div>
      </div>
    </div>
  );
}
