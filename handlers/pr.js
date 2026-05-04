const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = function handlePR(payload, webhookUrl, thumbnail) {
  if (!webhookUrl) return;
  if (!["opened", "closed", "reopened"].includes(payload.action)) return;

  const intent = payload.action === "opened" ? "Opened" : "Closed";

  const webhook = new WebhookClient({ url: buildHookUrl(webhookUrl) });
  const embed = new EmbedBuilder()
    .setTitle(
      `Pull Request ${intent}: #${payload.pull_request.number} ${payload.pull_request.title}`,
    )
    .setThumbnail(thumbnail ?? payload.repository.owner?.avatar_url)
    .setURL(payload.pull_request.html_url)
    .setDescription(
      payload.pull_request.body
        ? payload.pull_request.body.substring(0, 200) + "..."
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
