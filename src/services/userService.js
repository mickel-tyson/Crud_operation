const pool = require('../config/database');

class UserService {
  async createUser(userData) {
    const { name, email, age } = userData;
    try {
      const [result] = await pool.execute(
        'INSERT INTO users (name, email, age) VALUES (?, ?, ?)',
        [name, email, age]
      );
      return { id: result.insertId, name, email, age };
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new Error('Email already exists');
      }
      throw error;
    }
  }

  async getAllUsers(page = 1, limit = 10, search = '') {
    const offset = (page - 1) * limit;
    let query = 'SELECT id, name, email, age, created_at FROM users';
    let countQuery = 'SELECT COUNT(*) as total FROM users';
    const params = [];
    const countParams = [];

    if (search) {
      query += ' WHERE name LIKE ? OR email LIKE ?';
      countQuery += ' WHERE name LIKE ? OR email LIKE ?';
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm);
      countParams.push(searchTerm, searchTerm);
    }

    query += ' ORDER BY created_at DESC LIMIT ? OFFSET ?';
    params.push(limit, offset);

    const [rows] = await pool.execute(query, params);
    const [countResult] = await pool.execute(countQuery, countParams);
    const total = countResult[0].total;

    return {
      users: rows,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  async getUserById(id) {
    const [rows] = await pool.execute(
      'SELECT id, name, email, age, created_at FROM users WHERE id = ?',
      [id]
    );
    if (rows.length === 0) {
      throw new Error('User not found');
    }
    return rows[0];
  }

  async updateUser(id, userData) {
    const { name, email, age } = userData;
    const [result] = await pool.execute(
      'UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?',
      [name, email, age, id]
    );
    if (result.affectedRows === 0) {
      throw new Error('User not found');
    }
    return { id, name, email, age };
  }

  async deleteUser(id) {
    const [result] = await pool.execute('DELETE FROM users WHERE id = ?', [id]);
    if (result.affectedRows === 0) {
      throw new Error('User not found');
    }
    return { message: 'User deleted successfully' };
  }
}

module.exports = new UserService();