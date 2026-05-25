const express = require("express");

const app = express();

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
app.get("/day-1", (req, res) => {
    let { page = 1, limit = 5 } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    const start = (page - 1) * limit;
    const end = page * limit;

    const paginatedNotes = notes.slice(start, end);

    res.status(200).json({
        page,
        limit,
        total: notes.length,
        data: paginatedNotes
    });
});

app.post("/day-1", (req, res) => {
    const { title, body } = req.body;

    const newNote = {
        id: notes.length + 1,
        title,
        body
    };

    notes.push(newNote);

    res.status(201).json({
        message: "Note created successfully",
        note: newNote
    });
});

// get particular id
app.get("/day-1/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            status: "error",
            message: "Note not found"
        });
    }

    res.status(200).json(note);
});

//put
app.put("/day-1/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const { title, body } = req.body;

    const note = notes.find(note => note.id === id);

    if (!note) {
        return res.status(404).json({
            status: "error",
            message: "Note not found"
        });
    }

    note.title = title;
    note.body = body;

    res.status(200).json({
        status: "success",
        message: "Note updated successfully",
        note
    });
});

// delete
app.delete("/day-1/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const noteIndex = notes.findIndex(note => note.id === id);

    if (noteIndex === -1) {
        return res.status(404).json({
            status: "error",
            message: "Note not found"
        });
    }

    notes.splice(noteIndex, 1);

    res.status(200).json({
        status: "success",
        message: "Note deleted successfully"
    });
});

//validation
app.post("/day-1", (req, res) => {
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