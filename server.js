require("dotenv").config();
const express = require("express");
const http = require("http");
const cors = require("cors");

const platformForumRoutes        = require("./platform/routes/forum");
const platformPlayersRoutes      = require("./platform/routes/players");
const platformNewsRoutes         = require("./platform/routes/news");
const platformCompetitionsRoutes = require("./platform/routes/competitions");
const platformSupportRoutes      = require("./platform/routes/support");
const platformNotificationsRoutes = require("./platform/routes/notifications");
const platformCodesRoutes        = require("./platform/routes/codes");
const platformDailyRewardRoutes  = require("./platform/routes/daily-reward");

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/api/platform/forum",        platformForumRoutes);
app.use("/api/platform/players",      platformPlayersRoutes);
app.use("/api/platform/news",         platformNewsRoutes);
app.use("/api/platform/competitions", platformCompetitionsRoutes);
app.use("/api/platform/support",      platformSupportRoutes);
app.use("/api/platform/notifications", platformNotificationsRoutes);
app.use("/api/platform/codes",        platformCodesRoutes);
app.use("/api/platform/daily-reward", platformDailyRewardRoutes);

app.get("/", (req, res) => {
  res.json({ status: "ok" });
});

server.listen(PORT, () => {
  console.log(`Platform backend running on http://localhost:${PORT}`);
});
