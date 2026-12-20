const { SlashCommandBuilder } = require("discord.js");
const math = require("math-expression-evaluator");
const actualmath = new math();

module.exports = {
    data: new SlashCommandBuilder()
        .setName("calc")
        .setDescription("Calculates your equation!")
        .addStringOption((option) => option.setName('equation').setDescription('Your equation').setRequired(true)),
    async execute(interaction) {
        const equation = interaction.options.getString('equation');
        let answer;
        try {
            answer = actualmath.eval(equation);
            await interaction.reply(`Answer: ${answer}`);
        } catch (err) {
            await interaction.reply(`Invalid math equation: ${err}`);
        }
    }
}