const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = (payload) => {
  if (!["opened", "closed", "reopened"].includes(payload.action)) return;

  const intent = payload.action === "opened" ? "Opened" : "Closed";

  const webhook = new WebhookClient({
    url: buildHookUrl(process.env.WEBHOOK_PR),
  });
  const embed = new EmbedBuilder()
    .setTitle(
      `Pull Request ${intent}: #${payload.pull_request.number} ${payload.pull_request.title}`,
    )
    .setThumbnail(payload.repository.owner?.avatar_url)
    .setURL(payload.pull_request.html_url)
    .setAuthor({
      name: payload.sender.login,
      iconURL: payload.sender.avatar_url,
      url: payload.sender.html_url,
    })
    .setColor(randomColor());

  webhook.send({ embeds: [embed] });
};
