const pool = require("../db");
const { summarizeNote } = require("../services/groq-service");

const summarize = async (req, res) => {
  try {
    const noteId = req.params.id;
    const userId = req.user.userId;

    const noteResult = await pool.query(
      "SELECT * FROM notes WHERE id = $1 AND user_id = $2",
      [noteId, userId]
    );

    if (noteResult.rows.length === 0) {
      return res.status(404).json({
        status: "error",
        message: "Note not found"
      });
    }

    const note = noteResult.rows[0];

    if (note.summary) {
      return res.status(200).json({
        status: "success",
        summary: note.summary,
        cached: true
      });
    }

    const summary = await summarizeNote(note.body);

    await pool.query(
      "UPDATE notes SET summary = $1 WHERE id = $2",
      [summary, noteId]
    );

    res.status(200).json({
      status: "success",
      summary,
      cached: false
    });

  } catch (err) {
    console.error(err.message);

    res.status(500).json({
      status: "error",
      message: "Failed to generate summary"
    });
  }
};

module.exports = { summarize };