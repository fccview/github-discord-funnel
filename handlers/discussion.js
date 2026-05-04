const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = function handleDiscussion(payload, webhookUrl, thumbnail) {
  if (!webhookUrl) return;
  if (!["created", "edited", "deleted", "commented"].includes(payload.action))
    return;

  let intent = "";
  if (payload.action === "created") {
    intent = "Created";
  } else if (payload.action === "edited") {
    intent = "Edited";
  } else if (payload.action === "deleted") {
    intent = "Deleted";
  } else if (payload.action === "commented") {
    intent = "Commented on";
  }

  const webhook = new WebhookClient({ url: buildHookUrl(webhookUrl) });
  const embed = new EmbedBuilder()
    .setTitle(`${intent} discussion: ${payload.discussion.title}`)
    .setURL(payload.discussion.html_url)
    .setThumbnail(thumbnail ?? payload.repository.owner?.avatar_url)
    .setAuthor({
      name: payload.sender.login,
      iconURL: payload.sender.avatar_url,
      url: payload.sender.html_url,
    })
    .setColor(randomColor());

  webhook.send({ embeds: [embed] });
};
