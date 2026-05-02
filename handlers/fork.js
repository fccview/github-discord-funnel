const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = (payload) => {
  const webhook = new WebhookClient({
    url: buildHookUrl(process.env.WEBHOOK_FORK),
  });
  const embed = new EmbedBuilder()
    .setTitle(`Forked by ${payload.sender.login}`)
    .setThumbnail(payload.repository.owner?.avatar_url)
    .setURL(payload.forkee.html_url)
    .setAuthor({
      name: payload.sender.login,
      iconURL: payload.sender.avatar_url,
      url: payload.sender.html_url,
    })
    .setDescription(
      `forked **[${payload.forkee.full_name}](${payload.forkee.html_url})**`,
    )
    .setColor(randomColor());

  webhook.send({ embeds: [embed] });
};
