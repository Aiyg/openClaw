/**
 * User Model
 * 简易内存存储 - 生产环境请替换为数据库 (MongoDB/PostgreSQL)
 */

const bcrypt = require('bcryptjs');

// In-memory user storage (replace with database in production)
const users = new Map();

class User {
  constructor({ email, password, name }) {
    this.id = Date.now().toString();
    this.email = email;
    this.name = name;
    this.passwordHash = null;
    this.createdAt = new Date().toISOString();
    
    // Hash password
    if (password) {
      this.passwordHash = bcrypt.hashSync(password, 10);
    }
  }

  /**
   * 验证密码
   */
  verifyPassword(plainPassword) {
    return bcrypt.compareSync(plainPassword, this.passwordHash);
  }

  /**
   * 返回不含密码的用户数据
   */
  toJSON() {
    return {
      id: this.id,
      email: this.email,
      name: this.name,
      createdAt: this.createdAt
    };
  }

  // Static methods
  static create(userData) {
    const user = new User(userData);
    users.set(user.email.toLowerCase(), user);
    return user;
  }

  static findByEmail(email) {
    return users.get(email.toLowerCase());
  }

  static findById(id) {
    for (const user of users.values()) {
      if (user.id === id) return user;
    }
    return null;
  }

  static getAll() {
    return Array.from(users.values()).map(u => u.toJSON());
  }
}

module.exports = User;
