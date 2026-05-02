const express = require("express");
const SmeeClient = require("smee-client");
require("dotenv").config();

const handleStar = require("./handlers/star");
const handleFork = require("./handlers/fork");
const handleIssue = require("./handlers/issue");
const handlePR = require("./handlers/pr");
const handleDiscussion = require("./handlers/discussion");

const app = express();
app.use(express.json());

app.post("/events", (req, res) => {
  const eventType = req.headers["x-github-event"];
  const payload = req.body;

  console.log(`Intercepted Event: ${eventType}`);

  switch (eventType) {
    case "star":
      handleStar(payload);
      break;
    case "fork":
      handleFork(payload);
      break;
    case "issues":
      handleIssue(payload);
      break;
    case "pull_request":
      handlePR(payload);
      break;
    case "discussion":
      handleDiscussion(payload);
      break;
  }

  res.status(200).send("OK");
});

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Local listener running on port ${port}`);

  const smee = new SmeeClient({
    source: process.env.SMEE_URL,
    target: `http://localhost:${port}/events`,
    logger: console,
  });
  smee.start();
});
