export default function FilterBar({ filters, onFilterChange }) {
  return (
    <div className="bg-gray-800 border border-gray-700 rounded-lg shadow-xl p-4">
      <h3 className="font-semibold text-white mb-3">Bộ lọc</h3>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Trạng thái
          </label>
          <select
            value={filters.status}
            onChange={(e) => onFilterChange({ ...filters, status: e.target.value })}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
          >
            <option value="">Tất cả</option>
            <option value="Chưa hoàn thành">Chưa hoàn thành</option>
            <option value="Đang thực hiện">Đang thực hiện</option>
            <option value="Đã hoàn thành">Đã hoàn thành</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Mức độ ưu tiên
          </label>
          <select
            value={filters.priority}
            onChange={(e) => onFilterChange({ ...filters, priority: e.target.value })}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
          >
            <option value="">Tất cả</option>
            <option value="Thấp">Thấp</option>
            <option value="Trung bình">Trung bình</option>
            <option value="Cao">Cao</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-300 mb-2">
            Xem theo
          </label>
          <select
            value={filters.view}
            onChange={(e) => onFilterChange({ ...filters, view: e.target.value })}
            className="w-full px-3 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-600"
          >
            <option value="all">Tất cả</option>
            <option value="today">Hôm nay</option>
            <option value="week">Tuần này</option>
            <option value="month">Tháng này</option>
          </select>
        </div>

        <button
          onClick={() => onFilterChange({ status: '', priority: '', view: 'all' })}
          className="w-full px-4 py-2 bg-gray-700 text-gray-200 rounded-lg hover:bg-gray-600 transition-colors text-sm font-medium"
        >
          Xóa bộ lọc
        </button>
      </div>
    </div>
  );
}
