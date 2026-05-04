const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = function handlePush(payload, webhookUrl, thumbnail) {
  if (!webhookUrl) return;

  const branch = payload.ref?.replace("refs/heads/", "") ?? payload.ref;
  const commits = (payload.commits ?? []).slice(0, 5);
  const description = commits
    .map((c) => `[\`${c.id.slice(0, 7)}\`](${c.url}) ${c.message.split("\n")[0]}`)
    .join("\n");

  const webhook = new WebhookClient({ url: buildHookUrl(webhookUrl) });
  const embed = new EmbedBuilder()
    .setTitle(`Pushed to \`${branch}\``)
    .setThumbnail(thumbnail ?? payload.repository.owner?.avatar_url)
    .setURL(payload.compare)
    .setDescription(description || "No commits.")
    .setAuthor({
      name: payload.pusher.name,
      url: `https://github.com/${payload.pusher.name}`,
    })
    .setColor(randomColor());

  webhook.send({ embeds: [embed] });
};
