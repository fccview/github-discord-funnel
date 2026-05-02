const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = (payload) => {
  if (!["created", "deleted"].includes(payload.action)) return;

  const intent = payload.action === "created" ? "Starred" : "Unstarred";

  const webhook = new WebhookClient({
    url: buildHookUrl(process.env.WEBHOOK_STAR),
  });
  const embed = new EmbedBuilder()
    .setTitle(`${intent} by ${payload.sender.login}`)
    .setThumbnail(payload.repository.owner?.avatar_url)
    .setURL(payload.sender.html_url)
    .setAuthor({
      name: payload.sender.login,
      iconURL: payload.sender.avatar_url,
      url: payload.sender.html_url,
    })
    .setDescription(
      `${intent} **[${payload.repository.full_name}](${payload.repository.html_url})**`,
    )
    .setColor(randomColor());

  webhook.send({ embeds: [embed] });
};
