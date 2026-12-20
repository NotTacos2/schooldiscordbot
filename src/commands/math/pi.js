const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder().setName("pi").setDescription("Replies with the number pi!"),
    async execute(interaction) {
        await interaction.reply("3.14159265358979323846");
    },
};