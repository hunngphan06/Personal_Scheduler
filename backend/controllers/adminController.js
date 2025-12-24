import User from '../models/User.js';
import Schedule from '../models/Schedule.js';

// Lấy thống kê admin
export const getAdminStats = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const activeUsers = await User.countDocuments({ isActive: true });
    const adminUsers = await User.countDocuments({ role: 'admin' });
    const totalSchedules = await Schedule.countDocuments();

    const recentUsers = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      stats: {
        totalUsers,
        activeUsers,
        adminUsers,
        totalSchedules
      },
      recentUsers
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy danh sách users
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search = '', role = '' } = req.query;
    
    const query = {};
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } }
      ];
    }
    if (role) {
      query.role = role;
    }

    const users = await User.find(query)
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const count = await User.countDocuments(query);

    res.json({
      users,
      totalPages: Math.ceil(count / limit),
      currentPage: page,
      total: count
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Lấy user theo ID
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    const scheduleCount = await Schedule.countDocuments({ user: user._id });

    res.json({ user, scheduleCount });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Cập nhật role user
export const updateUserRole = async (req, res) => {
  try {
    const { role } = req.body;

    if (!['user', 'admin'].includes(role)) {
      return res.status(400).json({ message: 'Role không hợp lệ' });
    }

    // Không cho phép tự thay đổi role của chính mình
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: 'Không thể thay đổi role của chính mình' });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { role },
      { new: true, runValidators: true }
    ).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    res.json({ message: 'Cập nhật role thành công', user });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Bật/tắt trạng thái user
export const toggleUserStatus = async (req, res) => {
  try {
    // Không cho phép tự khóa chính mình
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: 'Không thể khóa tài khoản của chính mình' });
    }

    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    user.isActive = !user.isActive;
    await user.save();

    res.json({ 
      message: `${user.isActive ? 'Kích hoạt' : 'Khóa'} tài khoản thành công`, 
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        isActive: user.isActive
      }
    });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};

// Xóa user
export const deleteUser = async (req, res) => {
  try {
    // Không cho phép tự xóa chính mình
    if (req.user._id.toString() === req.params.id) {
      return res.status(400).json({ message: 'Không thể xóa tài khoản của chính mình' });
    }

    const user = await User.findById(req.params.id);
    
    if (!user) {
      return res.status(404).json({ message: 'Không tìm thấy user' });
    }

    // Xóa tất cả schedules của user
    await Schedule.deleteMany({ user: user._id });
    
    // Xóa user
    await User.findByIdAndDelete(req.params.id);

    res.json({ message: 'Xóa user và dữ liệu liên quan thành công' });
  } catch (error) {
    res.status(500).json({ message: 'Lỗi server', error: error.message });
  }
};
