// adding axios
const axios = require("axios");

// hashed password
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const pool = require("./db");
require("dotenv").config();

const express = require("express");

const app = express();

const auth = require("./middleware/auth");

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

const PORT = 3000;

let notes = [];

app.get("/", (req, res) => {
  res.json({
    message: "Notes API is running"
  });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// get
app.get("/day-1", auth, async (req, res) => {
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
});

//post
app.post("/day-1", auth, async (req, res) => {
  try {
    const { title, body } = req.body;

    const userId = req.user.userId;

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
});

// get particular id
app.get("/day-1/:id", auth, async (req, res) => {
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
});

//put
app.put("/day-1/:id", auth, async (req, res) => {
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
});

// delete
app.delete("/day-1/:id", auth, async (req, res) => {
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
});

//validation
app.post("/day-1", auth, async (req, res) => {
  const { title, body } = req.body;

  if (!title || title.trim() === "") {
    return res.status(400).json({
      status: "error",
      message: "Title is required"
    });
  }

  if (!body || body.trim().length < 10) {
    return res.status(400).json({
      status: "error",
      message: "Body must be at least 10 characters long"
    });
  }

  const newNote = {
    id: notes.length + 1,
    title,
    body
  };

  notes.push(newNote);

  res.status(201).json({
    status: "success",
    message: "Note created successfully",
    note: newNote
  });
});

// register endpoint
app.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if user exists
    const userExists = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userExists.rows.length > 0) {
      return res.status(400).json({
        status: "error",
        message: "User already exists"
      });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // insert user
    const newUser = await pool.query(
      "INSERT INTO users (email, password) VALUES ($1, $2) RETURNING *",
      [email, hashedPassword]
    );

    res.status(201).json({
      status: "success",
      message: "User registered successfully",
      user: newUser.rows[0]
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
});

// login endpoint
app.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // check if user exists
    const userResult = await pool.query(
      "SELECT * FROM users WHERE email = $1",
      [email]
    );

    if (userResult.rows.length === 0) {
      return res.status(400).json({
        status: "error",
        message: "Invalid credentials"
      });
    }

    const user = userResult.rows[0];

    // compare password
    const validPassword = await bcrypt.compare(password, user.password);

    if (!validPassword) {
      return res.status(400).json({
        status: "error",
        message: "Invalid credentials"
      });
    }

    // generate token
    const token = jwt.sign(
      { userId: user.id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: "1h" }
    );

    res.status(200).json({
      status: "success",
      message: "Login successful",
      token
    });

  } catch (err) {
    res.status(500).json({
      status: "error",
      message: "Server error"
    });
  }
});

// ai summarizer
app.post("/day-1/:id/summarize", auth, async (req, res) => {
  try {

    const noteId = req.params.id;
    const userId = req.user.userId;

    // get note and verify ownership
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

    // check cached summary
    if (note.summary) {
      return res.status(200).json({
        status: "success",
        summary: note.summary,
        cached: true
      });
    }

    // call Groq API
    const groqResponse = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: "llama-3.3-70b-versatile",
        messages: [
          {
            role: "user",
            content: `Summarize this note clearly and briefly:\n\n${note.body}`
          }
        ]
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        },
        timeout: 10000
      }
    );

    const summary =
      groqResponse.data.choices[0].message.content;

    // save summary to database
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

    console.error(err.response?.data || err.message);

    // graceful error handling
    if (err.code === "ECONNABORTED") {
      return res.status(504).json({
        status: "error",
        message: "Groq request timeout"
      });
    }

    if (err.response?.status === 429) {
      return res.status(429).json({
        status: "error",
        message: "Rate limit exceeded"
      });
    }

    res.status(500).json({
      status: "error",
      message: "Failed to generate summary"
    });
  }
});