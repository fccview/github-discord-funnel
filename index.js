const express = require("express");
const SmeeClient = require("smee-client");
const config = require("./config.json");

const handleStar = require("./handlers/star");
const handleFork = require("./handlers/fork");
const handleIssue = require("./handlers/issue");
const handlePR = require("./handlers/pr");
const handleDiscussion = require("./handlers/discussion");
const handlePush = require("./handlers/push");
const handleRelease = require("./handlers/release");
const handleWorkflow = require("./handlers/workflow");

const handlers = {
  star: handleStar,
  fork: handleFork,
  issues: handleIssue,
  pull_request: handlePR,
  discussion: handleDiscussion,
  push: handlePush,
  release: handleRelease,
  workflow_run: handleWorkflow,
};

const app = express();
app.use(express.json());

app.post("/events", (req, res) => {
  const eventType = req.headers["x-github-event"];
  const payload = req.body;
  const repoConfig = {
    ...config.all_repos,
    ...(config.repos?.[payload.repository?.full_name] ?? {}),
  };

  if (!Object.keys(repoConfig).length) {
    console.log(`No config for repo: ${payload.repository?.full_name}`);
    return res.status(200).send("OK");
  }

  console.log(`Intercepted Event: ${eventType}`);

  const thumbnail = repoConfig.thumbnail || null;

  const handler = handlers[eventType];
  if (handler) handler(payload, repoConfig[eventType], thumbnail, repoConfig[`${eventType}_ping_roles`], repoConfig);

  res.status(200).send("OK");
});

const port = config.port || 3000;
app.listen(port, () => {
  console.log(`Local listener running on port ${port}`);

  const smee = new SmeeClient({
    source: config.smeeUrl,
    target: `http://localhost:${port}/events`,
    logger: console,
  });
  smee.start();
});
