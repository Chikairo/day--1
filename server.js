const express = require("express");
const app = express();
require("dotenv").config();

const authRoutes = require("./routes/auth-routes");
const aiRoutes = require("./routes/ai-routes");
const notesRoutes = require("./routes/notes-routes");

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.url}`);
  next();
});

app.use(authRoutes);
app.use("/ai", aiRoutes);
app.use("/day-1", notesRoutes);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});