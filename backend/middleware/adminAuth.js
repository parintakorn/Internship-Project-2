const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

const adminAuth = async (req, res, next) => {
  try {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error('JWT_SECRET is not configured.');
      return res.status(500).json({ message: 'Server authentication is not configured' });
    }

    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ message: 'ไม่มี token' });
    }

    const token = authHeader.slice('Bearer '.length);
    const decoded = jwt.verify(token, jwtSecret);
    const userId = decoded.id || decoded.user_id || decoded.userId;

    if (!userId) {
      return res.status(401).json({ message: 'Token ไม่ถูกต้อง' });
    }

    const result = await pool.query(
      'SELECT user_id, email, name, role FROM users WHERE user_id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ message: 'ไม่พบผู้ใช้' });
    }

    const user = result.rows[0];
    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'ไม่มีสิทธิ์เข้าถึง (Admin เท่านั้น)' });
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Admin authentication failed:', error.name || 'UnknownError');

    if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
      return res.status(401).json({
        message: error.name === 'TokenExpiredError' ? 'Token หมดอายุ' : 'Token ไม่ถูกต้อง'
      });
    }

    return res.status(500).json({ message: 'เกิดข้อผิดพลาดในระบบ' });
  }
};

module.exports = adminAuth;
