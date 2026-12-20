const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("animalears").setDescription("replies with random animal ears image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.kemonomimi();
        const animalears = new EmbedBuilder()
            .setTitle("Kemonomimi")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [animalears] });
    },
};