const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');

const authMiddleware = async (req, res, next) => {
  try {
    const jwtSecret = process.env.JWT_SECRET;

    if (!jwtSecret) {
      console.error('JWT_SECRET is not configured.');
      return res.status(500).json({
        success: false,
        message: 'Server authentication is not configured'
      });
    }

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({
        success: false,
        message: 'ไม่มี token'
      });
    }

    const token = authHeader.slice('Bearer '.length);
    const decoded = jwt.verify(token, jwtSecret);

    const userId = decoded.user_id || decoded.id;
    if (!userId) {
      return res.status(401).json({
        success: false,
        message: 'Token ไม่ถูกต้อง'
      });
    }

    const result = await pool.query(
      'SELECT user_id, email, name, phone, role FROM users WHERE user_id = $1',
      [userId]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'ไม่พบผู้ใช้'
      });
    }

    req.user = result.rows[0];
    req.userId = result.rows[0].user_id;
    next();
  } catch (error) {
    console.error('Authentication failed:', error.name || 'UnknownError');
    return res.status(401).json({
      success: false,
      message: 'Token ไม่ถูกต้อง'
    });
  }
};

module.exports = authMiddleware;
