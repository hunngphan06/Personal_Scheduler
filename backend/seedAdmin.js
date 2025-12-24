import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';

dotenv.config();

const seedAdmin = async () => {
  try {
    // Kết nối MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Đã kết nối MongoDB');

    // Xóa admin cũ (nếu có)
    await User.deleteOne({ email: 'admin@scheduler.com' });
    console.log('🗑️  Đã xóa admin cũ (nếu có)');

    // Tạo tài khoản admin mới
    const admin = await User.create({
      name: 'Administrator',
      email: 'admin@scheduler.com',
      password: 'admin123456', // Sẽ được hash tự động bởi pre-save hook
      role: 'admin',
      timezone: 'Asia/Ho_Chi_Minh',
      isActive: true
    });

    console.log('✅ Đã tạo tài khoản admin thành công!');
    console.log('📧 Email: admin@scheduler.com');
    console.log('🔑 Password: admin123456');
    console.log('👑 Role: admin');
    console.log(`🆔 ID: ${admin._id}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Lỗi:', error.message);
    process.exit(1);
  }
};

seedAdmin();
