import axios from 'axios';

// Set base URL
axios.defaults.baseURL = 'http://localhost:5000';

const API_URL = '/api/schedules';

export const scheduleAPI = {
  // Lấy tất cả lịch trình
  getAll: async (params = {}) => {
    const response = await axios.get(API_URL, { params });
    return response.data;
  },

  // Lấy lịch trình theo ID
  getById: async (id) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  // Tạo lịch trình mới
  create: async (data) => {
    const response = await axios.post(API_URL, data);
    return response.data;
  },

  // Cập nhật lịch trình
  update: async (id, data, updateType = 'single') => {
    const response = await axios.put(`${API_URL}/${id}?updateType=${updateType}`, data);
    return response.data;
  },

  // Xóa lịch trình
  delete: async (id, deleteType = 'single') => {
    const response = await axios.delete(`${API_URL}/${id}?deleteType=${deleteType}`);
    return response.data;
  },

  // Tìm kiếm lịch trình
  search: async (keyword) => {
    const response = await axios.get(`${API_URL}/search`, {
      params: { keyword }
    });
    return response.data;
  }
};
