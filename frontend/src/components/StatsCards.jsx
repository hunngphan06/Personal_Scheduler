export default function StatsCards({ schedules, filteredSchedules }) {
  const completedCount = schedules.filter(s => s.status === 'Đã hoàn thành').length;
  const inProgressCount = schedules.filter(s => s.status === 'Đang thực hiện').length;

  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl p-4">
      <h3 className="font-semibold text-white mb-3 flex items-center gap-2">
        <svg className="w-5 h-5 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
        Thống kê
      </h3>
      <div className="space-y-3">
        <div className="flex justify-between items-center p-3 bg-gray-700 rounded-lg">
          <span className="text-gray-300 text-sm">Tổng số:</span>
          <span className="font-bold text-lg text-white">{schedules.length}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-blue-900 bg-opacity-50 border border-blue-800 rounded-lg">
          <span className="text-gray-300 text-sm">Hiển thị:</span>
          <span className="font-bold text-lg text-blue-400">{filteredSchedules.length}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-green-900 bg-opacity-50 border border-green-800 rounded-lg">
          <span className="text-gray-300 text-sm">Hoàn thành:</span>
          <span className="font-bold text-lg text-green-400">{completedCount}</span>
        </div>
        <div className="flex justify-between items-center p-3 bg-yellow-900 bg-opacity-50 border border-yellow-800 rounded-lg">
          <span className="text-gray-300 text-sm">Đang làm:</span>
          <span className="font-bold text-lg text-yellow-400">{inProgressCount}</span>
        </div>
      </div>
    </div>
  );
}
