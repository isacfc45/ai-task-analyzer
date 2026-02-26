const axios = require("axios");

exports.sendTaskToWebhook = async (task) => {
  try {
    return await axios.post(process.env.WEBHOOK_URL, task);
  } catch (error) {
    console.error("Erro ao enviar webhook:", error.message);
  }
};
