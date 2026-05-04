const { WebhookClient } = require("discord.js");
const { buildHookUrl } = require("../utils/functional");

module.exports = function handleRelease(payload, webhookUrl, _thumbnail, pingRoles, repoConfig) {
  if (!webhookUrl) return;
  if (payload.action !== "published") return;

  const { name, emoji } = repoConfig ?? {};
  const displayName = name ?? payload.repository.name;
  const tag = payload.release.tag_name;

  const firstParagraph = payload.release.body?.split("\n\n")[0]?.trim();
  const bodyExcerpt =
    firstParagraph && !/^[#\-\*\[]/.test(firstParagraph)
      ? `\n\n${firstParagraph}`
      : "";

  const pings = pingRoles?.length ? pingRoles.map((id) => `<@&${id}>`).join(" ") : "";
  const header = emoji ? `${emoji} ${displayName}` : displayName;

  const content = [
    pings,
    `\n${header} ${tag} has been released!${bodyExcerpt}`,
    `\nCheck out the changelog here: ${payload.release.html_url}`,
  ]
    .filter(Boolean)
    .join("\n");

  const webhook = new WebhookClient({ url: buildHookUrl(webhookUrl) });
  webhook.send({
    content,
    ...(pingRoles?.length && { allowedMentions: { roles: pingRoles } }),
  });
};
