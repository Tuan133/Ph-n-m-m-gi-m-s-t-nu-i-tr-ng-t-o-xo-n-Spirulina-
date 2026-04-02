import jwt from "jsonwebtoken";
import User from "../model/User.js";

const SECRET_KEY = "khoa_bi_mat_cua_bao";

export const login = async (req, res) => {
  try {
    
    const { username, password } = req.body;

   
    const user = await User.findOne({ 
        $or: [{ name: username }, { email: username }],
        password: password 
    });

    if (!user) {
      return res.status(401).json({ success: false, message: "Sai username hoặc mật khẩu!" });
    }

   
    const token = jwt.sign({ id: user._id, name: user.name }, SECRET_KEY, { expiresIn: "1h" });

    res.json({
      success: true,
      message: "Đăng nhập thành công!",
      token: token 
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};