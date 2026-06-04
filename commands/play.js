const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('play')
    .setDescription('播放音樂')
    .addStringOption(option =>
      option
        .setName('query')
        .setDescription('搜尋或 YouTube 連結')
        .setRequired(true)
    ),

  async execute(interaction) {
    const query = interaction.options.getString('query');
    
    if (!interaction.member.voice.channel) {
      return interaction.reply({
        content: '❌ 你需要先加入一個語音頻道！',
        ephemeral: true,
      });
    }

    await interaction.deferReply();

    try {
      const player = interaction.client.player;
      const queue = player.create(interaction.guild.id, {
        metadata: {
          channel: interaction.channel,
          requestedBy: interaction.user,
        },
      });

      if (!queue.connection)
        await queue.connect(interaction.member.voice.channel);

      const result = await player.search(query, {
        requestedBy: interaction.user,
      });

      if (!result || !result.tracks.length) {
        return interaction.editReply({
          content: '❌ 沒有找到相關的音樂！',
        });
      }

      const song = result.tracks[0];
      queue.addTrack(song);

      const embed = new EmbedBuilder()
        .setColor('#0099ff')
        .setTitle('🎵 已加入播放列表')
        .setDescription(`[${song.title}](${song.url})`)
        .addFields(
          { name: '作者', value: song.author || '未知', inline: true },
          { name: '時長', value: formatDuration(song.durationMS), inline: true },
          { name: '已加入', value: `📍 位置 #${queue.size}`, inline: true }
        )
        .setThumbnail(song.thumbnail)
        .setFooter({ text: `由 ${interaction.user.username} 請求` });

      if (!queue.playing) await queue.play();

      return interaction.editReply({ embeds: [embed] });
    } catch (error) {
      console.error('Error playing music:', error);
      return interaction.editReply({
        content: '❌ 播放音樂時發生錯誤！',
      });
    }
  },
};

function formatDuration(ms) {
  const seconds = Math.floor(ms / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);

  if (hours > 0) {
    return `${hours}:${String(minutes % 60).padStart(2, '0')}:${String(
      seconds % 60
    ).padStart(2, '0')}`;
  }
  return `${minutes}:${String(seconds % 60).padStart(2, '0')}`;
}
