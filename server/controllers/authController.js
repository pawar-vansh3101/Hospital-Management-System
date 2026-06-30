const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { sql } = require("../config/db");

// Register User
exports.register = async (req, res) => {
try {
const { name, email, password } = req.body;


const existingUser = await sql.query`
  SELECT * FROM Users
  WHERE Email = ${email}
`;

if (existingUser.recordset.length > 0) {
  return res.status(400).json({
    message: "Email already exists",
  });
}

const hashedPassword = await bcrypt.hash(password, 10);

await sql.query`
  INSERT INTO Users
  (Name, Email, PasswordHash)
  VALUES
  (${name}, ${email}, ${hashedPassword})
`;

res.status(201).json({
  message: "User registered successfully",
});


} catch (err) {
console.error(err);


res.status(500).json({
  message: "Server Error",
});


}
};

// Login User
exports.login = async (req, res) => {
try {
const { email, password } = req.body;


const result = await sql.query`
  SELECT * FROM Users
  WHERE Email = ${email}
`;

if (result.recordset.length === 0) {
  return res.status(401).json({
    message: "Invalid credentials",
  });
}

const user = result.recordset[0];

const validPassword = await bcrypt.compare(
  password,
  user.PasswordHash
);

if (!validPassword) {
  return res.status(401).json({
    message: "Invalid credentials",
  });
}

const token = jwt.sign(
  {
    id: user.Id,
    email: user.Email,
  },
  process.env.JWT_SECRET,
  {
    expiresIn: "1d",
  }
);

res.json({
  token,
  user: {
    id: user.Id,
    name: user.Name,
    email: user.Email,
  },
});


} catch (err) {
console.error(err);


res.status(500).json({
  message: "Server Error",
});


}
};
