import jwt from "jsonwebtoken";
const SECRET_KEY = "khoa_bi_mat_cua_bao";

export const verifyToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Lấy token từ header

  if (!token) {
    return res.status(401).json({ success: false, message: "Từ chối! Vui lòng đăng nhập để lấy Token." });
  }

  try {
   
    const decoded = jwt.verify(token, SECRET_KEY);
    req.user = decoded; 
    next(); 
  } catch (error) {
    return res.status(403).json({ success: false, message: "Token không hợp lệ hoặc đã hết hạn!" });
  }
};