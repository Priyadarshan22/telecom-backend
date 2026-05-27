const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");

const users = require("../data/users");

exports.login = async (req, res) => {

  const { email, password } = req.body;

  const user = users.find(
    (u) => u.email === email
  );

  if (!user) {
    return res.status(401).json({
      message: "Invalid email"
    });
  }

  const isMatch = await bcrypt.compare(
    password,
    user.password
  );

  if (!isMatch) {
    return res.status(401).json({
      message: "Invalid password"
    });
  }

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "1d"
    }
  );

  res.json({
    token,
    role: user.role
  });
};