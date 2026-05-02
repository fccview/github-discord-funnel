module.exports = {
  buildHookUrl: (webhook) => {
    if (webhook.includes("https://discord.com/api/webhooks/")) {
      return webhook;
    }

    return `https://discord.com/api/webhooks/${webhook}`;
  },
};
