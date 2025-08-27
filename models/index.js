const { Sequelize, DataTypes } = require('sequelize');

// Conexión a SQLite (creará blog.sqlite en la raíz)
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: 'blog.sqlite',
  logging: false,          // quita SQL logs en consola
});

// Definición de modelos
const Post = sequelize.define('Post', {
  title: DataTypes.STRING,
  content: DataTypes.TEXT,
});

const Author = sequelize.define('Author', {
  name: { type: DataTypes.STRING, allowNull: false },
});

// Relaciones
Author.hasMany(Post);
Post.belongsTo(Author);

module.exports = { sequelize, Post, Author };