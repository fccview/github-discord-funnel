const { WebhookClient, EmbedBuilder } = require("discord.js");
const { randomColor } = require("../utils/aesthetic");
const { buildHookUrl } = require("../utils/functional");

module.exports = function handleWorkflow(payload, webhookUrl, thumbnail) {
  if (!webhookUrl) return;
  if (payload.action !== "completed") return;

  const run = payload.workflow_run;
  const success = run.conclusion === "success";
  const status = success ? "✓ passed" : "✗ failed";

  const webhook = new WebhookClient({ url: buildHookUrl(webhookUrl) });
  const embed = new EmbedBuilder()
    .setTitle(`${run.name}: ${status}`)
    .setThumbnail(thumbnail ?? payload.repository.owner?.avatar_url)
    .setURL(run.html_url)
    .setDescription(`Branch: \`${run.head_branch}\``)
    .setAuthor({
      name: run.triggering_actor?.login ?? payload.sender.login,
      iconURL: run.triggering_actor?.avatar_url ?? payload.sender.avatar_url,
      url: run.triggering_actor?.html_url ?? payload.sender.html_url,
    })
    .setColor(randomColor());

  webhook.send({ embeds: [embed] });
};
