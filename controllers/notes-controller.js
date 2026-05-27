const pool = require("../db");

// GET ALL NOTES
const getNotes = async (req, res) => {
  try {
    const userId = req.user.userId;

    const notes = await pool.query(
      "SELECT * FROM notes WHERE user_id = $1",
      [userId]
    );

    res.status(200).json({
      status: "success",
      notes: notes.rows
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

// CREATE NOTE
const createNote = async (req, res) => {
  try {
    const { title, body } = req.body;
    const userId = req.user.userId;

    if (!title || title.trim() === "") {
      return res.status(400).json({
        status: "error",
        message: "Title is required"
      });
    }

    if (!body || body.trim().length < 10) {
      return res.status(400).json({
        status: "error",
        message: "Body must be at least 10 characters"
      });
    }

    const newNote = await pool.query(
      "INSERT INTO notes (title, body, user_id) VALUES ($1, $2, $3) RETURNING *",
      [title, body, userId]
    );

    res.status(201).json({
      status: "success",
      note: newNote.rows[0]
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

// GET SINGLE NOTE
const getNote = async (req, res) => {
  try {
    const userId = req.user.userId;
    const noteId = req.params.id;

    const note = await pool.query(
      "SELECT * FROM notes WHERE id = $1 AND user_id = $2",
      [noteId, userId]
    );

    if (note.rows.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Note not found"
      });
    }

    res.status(200).json({
      status: "success",
      note: note.rows[0]
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

// UPDATE NOTE
const updateNote = async (req, res) => {
  try {
    const userId = req.user.userId;
    const noteId = req.params.id;
    const { title, body } = req.body;

    const updated = await pool.query(
      "UPDATE notes SET title = $1, body = $2 WHERE id = $3 AND user_id = $4 RETURNING *",
      [title, body, noteId, userId]
    );

    if (updated.rows.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Note not found or unauthorized"
      });
    }

    res.status(200).json({
      status: "success",
      note: updated.rows[0]
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

// DELETE NOTE
const deleteNote = async (req, res) => {
  try {
    const userId = req.user.userId;
    const noteId = req.params.id;

    const deleted = await pool.query(
      "DELETE FROM notes WHERE id = $1 AND user_id = $2 RETURNING *",
      [noteId, userId]
    );

    if (deleted.rows.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Note not found or unauthorized"
      });
    }

    res.status(200).json({
      status: "success",
      message: "Note deleted successfully"
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
};

module.exports = {
  getNotes,
  createNote,
  getNote,
  updateNote,
  deleteNote
};