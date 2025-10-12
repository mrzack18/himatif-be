const dbPool = require("../config/database");

// READ ALL
const getAllBerita = () => {
  const sqlQuery = `
    SELECT * FROM berita
    ORDER BY date DESC;
  `;
  return dbPool.execute(sqlQuery);
};

// READ BY ID
const getBeritaById = (id) => {
  const sqlQuery = `
    SELECT * FROM berita WHERE id = ?;
  `;
  return dbPool.execute(sqlQuery, [id]);
};

// 🔹 READ BY SLUG
const getBeritaBySlug = (slug) => {
  const sqlQuery = `
    SELECT * FROM berita WHERE slug = ?;
  `;
  return dbPool.execute(sqlQuery, [slug]);
};

// CREATE
const createBerita = (data) => {
  const sqlQuery = `
    INSERT INTO berita (slug, title, image, category, date, author, excerpt, content)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `;
  const values = [
    data.slug,
    data.title,
    data.image || "/images/default.jpg",
    data.category,
    data.date,
    data.author,
    data.excerpt,
    data.content,
  ];
  return dbPool.execute(sqlQuery, values);
};

// UPDATE
const updateBerita = (id, data) => {
  const fields = [];
  const values = [];

  if (data.slug) {
    fields.push("slug = ?");
    values.push(data.slug);
  }
  if (data.title) {
    fields.push("title = ?");
    values.push(data.title);
  }
  if (data.image) {
    fields.push("image = ?");
    values.push(data.image);
  }
  if (data.category) {
    fields.push("category = ?");
    values.push(data.category);
  }
  if (data.date) {
    fields.push("date = ?");
    values.push(data.date);
  }
  if (data.author) {
    fields.push("author = ?");
    values.push(data.author);
  }
  if (data.excerpt) {
    fields.push("excerpt = ?");
    values.push(data.excerpt);
  }
  if (data.content) {
    fields.push("content = ?");
    values.push(data.content);
  }

  if (fields.length === 0) return Promise.resolve([{ affectedRows: 0 }]);

  const sqlQuery = `
    UPDATE berita
    SET ${fields.join(", ")}, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `;
  values.push(id);
  return dbPool.execute(sqlQuery, values);
};

// DELETE
const deleteBerita = (id) => {
  const sqlQuery = "DELETE FROM berita WHERE id = ?";
  return dbPool.execute(sqlQuery, [id]);
};

module.exports = {
  getAllBerita,
  getBeritaById,
  getBeritaBySlug,
  createBerita,
  updateBerita,
  deleteBerita,
};