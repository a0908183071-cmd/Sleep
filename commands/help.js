const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('顯示所有可用命令'),

  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setColor('#0099ff')
      .setTitle('🎵 Sleep Bot 命令幫助')
      .setDescription('以下是所有可用的命令:')
      .addFields(
        {
          name: '🎤 語音命令',
          value: '`/join` - 機器人加入你的語音頻道\n`/leave` - 機器人離開語音頻道',
          inline: false,
        },
        {
          name: '🎵 音樂播放命令',
          value: '`/play <搜尋>` - 播放音樂\n`/skip` - 跳過目前歌曲\n`/stop` - 停止播放\n`/pause` - 暫停\n`/resume` - 繼續播放',
          inline: false,
        },
        {
          name: '📋 播放列表命令',
          value: '`/queue` - 顯示播放列表\n`/nowplaying` - 顯示目前播放的歌曲',
          inline: false,
        },
        {
          name: '🔊 音量命令',
          value: '`/volume <0-100>` - 調整音量',
          inline: false,
        },
        {
          name: '📊 工具命令',
          value: '`/ping` - 檢查機器人延遲\n`/help` - 顯示此幫助訊息',
          inline: false,
        },
        {
          name: '💡 提示',
          value: '使用 `/` 後跟命令名稱來執行命令。所有命令都支持中文。',
          inline: false,
        }
      )
      .setFooter({
        text: 'Sleep Bot v1.0.0 | 音樂機器人',
      })
      .setTimestamp();

    await interaction.reply({
      embeds: [embed],
      ephemeral: true,
    });
  },
};
