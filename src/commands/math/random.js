const { SlashCommandBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("random")
        .setDescription("Picks a random number from low to high number")
        .addIntegerOption((option) => option.setName('min').setDescription('Minimum number').setRequired(true))
        .addIntegerOption((option) => option.setName('max').setDescription('Maximum number').setRequired(true)),
    async execute(interaction) {
        const min = interaction.options.getInteger('min');
        const max = interaction.options.getInteger('max');
        await interaction.reply(`${Math.floor(Math.random() * (max - min + 1) + min)}`);
    },
};