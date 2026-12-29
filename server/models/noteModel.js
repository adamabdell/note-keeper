import pool from "../db/index.js";

export async function findAllNotes() {
  const result = await pool.query("SELECT * FROM notes");
  return result.rows;
}

export async function insertNote(title, content) {
  const result = await pool.query(
    `INSERT INTO notes (title, content)
     VALUES ($1, $2)
     RETURNING *`,
    [title, content]
  );
  return result.rows[0];
}

export async function deleteNoteById(id){
    const result = await pool.query(
        `Delete FROM notes
        WHERE id = $1
        RETURNING *`, [id]
    );
    
    return result.rows[0];   // undefined if no note had that id
}
