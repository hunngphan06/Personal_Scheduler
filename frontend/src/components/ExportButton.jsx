import { useState } from 'react';
import { scheduleAPI } from '../services/api';
import { toast } from 'react-toastify';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { format } from 'date-fns';

// Function to remove Vietnamese accents
const removeVietnameseAccents = (str) => {
  if (!str) return '';
  str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
  str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
  str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
  str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
  str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
  str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
  str = str.replace(/đ/g, 'd');
  str = str.replace(/À|Á|Ạ|Ả|Ã|Â|Ầ|Ấ|Ậ|Ẩ|Ẫ|Ă|Ằ|Ắ|Ặ|Ẳ|Ẵ/g, 'A');
  str = str.replace(/È|É|Ẹ|Ẻ|Ẽ|Ê|Ề|Ế|Ệ|Ể|Ễ/g, 'E');
  str = str.replace(/Ì|Í|Ị|Ỉ|Ĩ/g, 'I');
  str = str.replace(/Ò|Ó|Ọ|Ỏ|Õ|Ô|Ồ|Ố|Ộ|Ổ|Ỗ|Ơ|Ờ|Ớ|Ợ|Ở|Ỡ/g, 'O');
  str = str.replace(/Ù|Ú|Ụ|Ủ|Ũ|Ư|Ừ|Ứ|Ự|Ử|Ữ/g, 'U');
  str = str.replace(/Ỳ|Ý|Ỵ|Ỷ|Ỹ/g, 'Y');
  str = str.replace(/Đ/g, 'D');
  return str;
};

export default function ExportButton() {
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [exportData, setExportData] = useState({
    startDate: '',
    endDate: '',
    format: 'pdf'
  });

  const handleChange = (e) => {
    setExportData({
      ...exportData,
      [e.target.name]: e.target.value
    });
  };

  const fetchSchedules = async () => {
    try {
      const data = await scheduleAPI.getAll();
      const schedules = data || [];

      // Filter by date range if provided
      let filtered = schedules;
      if (exportData.startDate || exportData.endDate) {
        filtered = schedules.filter(s => {
          const scheduleDate = new Date(s.startTime);
          
          let startDate = null;
          let endDate = null;
          
          if (exportData.startDate) {
            startDate = new Date(exportData.startDate);
            startDate.setHours(0, 0, 0, 0);
          }
          
          if (exportData.endDate) {
            endDate = new Date(exportData.endDate);
            endDate.setHours(23, 59, 59, 999);
          }
          
          let result = true;
          if (startDate && endDate) {
            result = scheduleDate >= startDate && scheduleDate <= endDate;
          } else if (startDate) {
            result = scheduleDate >= startDate;
          } else if (endDate) {
            result = scheduleDate <= endDate;
          }
          
          return result;
        });
      }

      return filtered;
    } catch (error) {
      toast.error('Không thể tải dữ liệu');
      console.error('Export error:', error);
      return [];
    }
  };

  const exportToPDF = async () => {
    setLoading(true);
    try {
      const schedules = await fetchSchedules();
      
      if (schedules.length === 0) {
        toast.warning('Không có dữ liệu để xuất');
        setLoading(false);
        return;
      }

      const doc = new jsPDF();
      
      // Add title
      doc.setFontSize(18);
      doc.text('Lich trinh cong viec', 14, 22);
      
      // Add date range if provided
      if (exportData.startDate || exportData.endDate) {
        doc.setFontSize(10);
        const dateRange = `Tu ${exportData.startDate || 'bat dau'} den ${exportData.endDate || 'hien tai'}`;
        doc.text(dateRange, 14, 30);
      }

      // Prepare table data - remove Vietnamese accents
      const tableData = schedules.map(schedule => [
        removeVietnameseAccents(schedule.title || '-'),
        removeVietnameseAccents(schedule.category || '-'),
        format(new Date(schedule.startTime), 'dd/MM/yyyy HH:mm'),
        format(new Date(schedule.endTime), 'dd/MM/yyyy HH:mm'),
        removeVietnameseAccents(schedule.priority || '-'),
        removeVietnameseAccents(schedule.status || '-')
      ]);

      // Add table
      autoTable(doc, {
        startY: exportData.startDate || exportData.endDate ? 35 : 30,
        head: [['Tieu de', 'Danh muc', 'Bat dau', 'Ket thuc', 'Uu tien', 'Trang thai']],
        body: tableData,
        styles: { fontSize: 8 },
        headStyles: { fillColor: [234, 179, 8] } // Yellow color
      });

      // Save PDF
      const fileName = `lich-trinh-${format(new Date(), 'dd-MM-yyyy')}.pdf`;
      doc.save(fileName);
      
      toast.success('Xuất PDF thành công!');
      setShowModal(false);
    } catch (error) {
      console.error('PDF Export Error:', error);
      toast.error('Xuất PDF thất bại: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const exportToCSV = async () => {
    setLoading(true);
    try {
      const schedules = await fetchSchedules();
      
      if (schedules.length === 0) {
        toast.warning('Không có dữ liệu để xuất');
        setLoading(false);
        return;
      }

      // Create CSV header
      const headers = ['Tiêu đề', 'Mô tả', 'Danh mục', 'Bắt đầu', 'Kết thúc', 'Ưu tiên', 'Trạng thái', 'Tags'];
      
      // Create CSV rows
      const rows = schedules.map(schedule => [
        schedule.title || '',
        schedule.description || '',
        schedule.category || '',
        format(new Date(schedule.startTime), 'dd/MM/yyyy HH:mm'),
        format(new Date(schedule.endTime), 'dd/MM/yyyy HH:mm'),
        schedule.priority || '',
        schedule.status || '',
        schedule.tags?.join('; ') || ''
      ]);

      // Combine header and rows
      const csvContent = [
        headers.join(','),
        ...rows.map(row => row.map(cell => `"${cell}"`).join(','))
      ].join('\n');

      // Create blob and download
      const blob = new Blob(['\ufeff' + csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      const url = URL.createObjectURL(blob);
      
      link.setAttribute('href', url);
      link.setAttribute('download', `lich-trinh-${format(new Date(), 'dd-MM-yyyy')}.csv`);
      link.style.visibility = 'hidden';
      
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      toast.success('Xuất CSV thành công!');
      setShowModal(false);
    } catch (error) {
      console.error('CSV Export Error:', error);
      toast.error('Xuất CSV thất bại: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleExport = () => {
    if (exportData.format === 'pdf') {
      exportToPDF();
    } else {
      exportToCSV();
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setShowModal(true)}
        className="fixed bottom-8 right-8 bg-gradient-to-r from-green-500 to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:shadow-green-500/50 hover:scale-110 transform transition-all z-40"
        title="Xuất file"
      >
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      </button>

      {/* Export Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center p-4 z-50">
          <div className="bg-gray-800 rounded-2xl shadow-xl max-w-md w-full p-8 border border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-white">📥 Xuất file</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-400 hover:text-gray-200 transition-colors"
              >
                <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <div className="space-y-4">
              {/* Date Range */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Từ ngày
                </label>
                <input
                  type="date"
                  name="startDate"
                  value={exportData.startDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Đến ngày
                </label>
                <input
                  type="date"
                  name="endDate"
                  value={exportData.endDate}
                  onChange={handleChange}
                  className="w-full px-4 py-2 bg-gray-900 border border-gray-600 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Format Selection */}
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">
                  Định dạng file
                </label>
                <div className="space-y-2">
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="format"
                      value="pdf"
                      checked={exportData.format === 'pdf'}
                      onChange={handleChange}
                      className="w-4 h-4 text-green-600 bg-gray-900 border-gray-600 focus:ring-green-500"
                    />
                    <span className="ml-2 text-sm text-gray-300">📄 PDF</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="radio"
                      name="format"
                      value="csv"
                      checked={exportData.format === 'csv'}
                      onChange={handleChange}
                      className="w-4 h-4 text-green-600 bg-gray-900 border-gray-600 focus:ring-green-500"
                    />
                    <span className="ml-2 text-sm text-gray-300">📊 CSV</span>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleExport}
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-700 text-white py-3 rounded-lg font-semibold hover:from-green-700 hover:to-emerald-800 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-800 transform transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                      Đang xuất...
                    </span>
                  ) : (
                    'Xuất file'
                  )}
                </button>
                <button
                  onClick={() => setShowModal(false)}
                  disabled={loading}
                  className="px-6 py-3 bg-gray-700 text-gray-300 rounded-lg font-semibold hover:bg-gray-600 transition-all disabled:opacity-50 border border-gray-600"
                >
                  Hủy
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center">
                {exportData.startDate || exportData.endDate 
                  ? 'Xuất lịch trình trong khoảng thời gian đã chọn'
                  : 'Xuất tất cả lịch trình'
                }
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
