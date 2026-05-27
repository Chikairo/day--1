const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const {
  getNotes,
  createNote,
  getNote,
  updateNote,
  deleteNote
} = require("../controllers/notes-controller");

router.get("/", auth, getNotes);
router.post("/", auth, createNote);
router.get("/:id", auth, getNote);
router.put("/:id", auth, updateNote);
router.delete("/:id", auth, deleteNote);

module.exports = router;