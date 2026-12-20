const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("wallpaper").setDescription("replies with random wallpaper image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.wallpaper();
        const wallpaper = new EmbedBuilder()
            .setTitle("A wallpaper")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [wallpaper] });
    },
};