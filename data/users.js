const bcrypt = require("bcryptjs");

const users = [
  {
    id: 1,
    email: "admin@test.com",
    password: bcrypt.hashSync("admin123", 10),
    role: "admin"
  }
];

module.exports = users;