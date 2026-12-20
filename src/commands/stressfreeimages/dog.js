const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("dog").setDescription("replies with random dog image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.woof();
        const dog = new EmbedBuilder()
            .setTitle("A dog image")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [dog] });
    },
};