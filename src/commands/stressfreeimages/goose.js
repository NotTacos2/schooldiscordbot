const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("goose").setDescription("replies with random goose image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.goose();
        const goose = new EmbedBuilder()
            .setTitle("A goose image")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [goose] });
    },
};