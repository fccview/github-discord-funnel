const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = function handleIssue(payload, webhookUrl, thumbnail) {
  if (!webhookUrl) return;
  if (!["opened", "closed", "reopened", "commented"].includes(payload.action))
    return;

  let intent = "";
  if (payload.action === "opened") {
    intent = "Opened";
  } else if (payload.action === "closed") {
    intent = "Closed";
  } else if (payload.action === "reopened") {
    intent = "Reopened";
  } else if (payload.action === "commented") {
    intent = "Commented on";
  }

  const webhook = new WebhookClient({ url: buildHookUrl(webhookUrl) });
  const embed = new EmbedBuilder()
    .setTitle(
      `${intent} issue: #${payload.issue.number} ${payload.issue.title}`,
    )
    .setThumbnail(thumbnail ?? payload.repository.owner?.avatar_url)
    .setURL(payload.issue.html_url)
    .setDescription(
      payload.issue.body
        ? payload.issue.body.substring(0, 200) + "..."
        : "No description provided.",
    )
    .setAuthor({
      name: payload.sender.login,
      iconURL: payload.sender.avatar_url,
      url: payload.sender.html_url,
    })
    .setColor(randomColor());

  webhook.send({ embeds: [embed] });
};
