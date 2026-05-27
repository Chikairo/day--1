const express = require("express");
const router = express.Router();

const auth = require("../middleware/auth");
const { summarize } = require("../controllers/ai-controller");

router.post("/:id/summarize", auth, summarize);

module.exports = router;