const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder().setName("e").setDescription("Replies with the number e!"),
    async execute(interaction) {
        await interaction.reply("2.718281828459045235360287471352");
    },
};