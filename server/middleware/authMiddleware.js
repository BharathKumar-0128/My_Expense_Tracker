const jwt = require('jsonwebtoken');
const User = require('../models/User');

<<<<<<< HEAD
exports.protect = async (req, res ,next) => {
    let token = req.headers.authorization?.split(" ")[1];
    if(!token) return res.status(401).json({message: "Not Authorized,not token"});

    try{
        const decoded = jwt.verify(token,process.env.JWT_SECRET);
        req.user = await User.findById(decoded.id).select('-password');
        next();
    }catch(err){
        res.status(401).json({message: "Not authorized, token failed"});
    }
=======
exports.protect = async (req, res, next) => {
  try {
    let token;
    
    // Check if token exists in headers
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }
    
    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'Not authorized to access this route'
      });
    }
    
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Get user from token
    req.user = await User.findById(decoded.id);
    
    if (!req.user) {
      return res.status(401).json({
        success: false,
        message: 'User not found'
      });
    }
    
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Not authorized to access this route'
    });
  }
>>>>>>> 9bf6e17 (Initial commit - Expense Tracker)
};