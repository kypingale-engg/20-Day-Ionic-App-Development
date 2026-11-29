
const bcrypt = require('bcrypt');

const users = [
  {
    id: 1,
    username: 'krushnai',
    passwordHash: bcrypt.hashSync('user123', 10),
    role: 'user'
  },
  {
    id: 2,
    username: 'admin',
    passwordHash: bcrypt.hashSync('admin123', 10),
    role: 'admin'
  }
];

module.exports = users;
