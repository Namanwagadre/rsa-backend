const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
  // Postman/Thunder Client se token header mein aayega
  const token = req.header('Authorization');

  // Agar token nahi mila
  if (!token) {
    return res.status(401).json({ message: "Access Denied! No token provided." });
  }

  try {
    // "Bearer " word ko hata kar sirf asli token nikalna
    const actualToken = token.replace('Bearer ', '');
    
    // Token check karna ki asli hai ya nakli
    const decoded = jwt.verify(actualToken, process.env.JWT_SECRET);
    
    // User ki details aage ki request ke liye bhej dena
    req.user = decoded; 
    next(); // Guard ne bola: "Aage jao"
  } catch (error) {
    res.status(401).json({ message: "Invalid Token!" });
  }
};