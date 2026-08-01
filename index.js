require('dotenv').config();
const { Client, GatewayIntentBits, ActivityType } = require('discord.js');
const cron = require('node-cron');
const axios = require('axios');

const client = new Client({
  intents: [GatewayIntentBits.Guilds],
});

const QUOTE_CHANNEL_ID = '1532974806025375794';
const MOTD_ROLE_ID = '1533174633170342018';

client.once('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}`);

  client.user.setActivity('discord.gg/H35N5WkrZ5', {
    type: ActivityType.Streaming,
    url: 'https://www.youtube.com/watch?v=4-fi9ZpCTyk',
  });

  cron.schedule('0 9 * * *', postDailyQuote, {
    timezone: 'America/Chicago',
  });
});

async function postDailyQuote() {
  try {
    const res = await axios.get('https://zenquotes.io/api/random');
    const { q: content, a: author } = res.data[0];

    const channel = await client.channels.fetch(QUOTE_CHANNEL_ID);
    await channel.send(`<@&${MOTD_ROLE_ID}>\n\n**"${content}"**\n— ${author}`);

    console.log('Posted daily quote');
  } catch (err) {
    console.error('Failed to post quote:', err);
  }
}

client.login(process.env.BOT_TOKEN);