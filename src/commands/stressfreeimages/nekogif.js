const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("nekogif").setDescription("replies with random neko gif! (stress free)"),
    async execute(interaction) {
        let owo = await neko.nekoGif();
        const nekogif = new EmbedBuilder()
            .setTitle("A neko gif")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [nekogif] });
    },
};