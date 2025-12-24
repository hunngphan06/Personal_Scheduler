export default function AddScheduleButton({ onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-gradient-to-r from-yellow-600 via-yellow-700 to-yellow-800 text-white px-6 py-3 rounded-lg hover:from-yellow-700 hover:via-yellow-800 hover:to-yellow-900 transition-all font-semibold shadow-xl flex items-center justify-center gap-2 transform hover:scale-105"
      disabled={disabled}
    >
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
      </svg>
      Thêm lịch trình
    </button>
  );
}
