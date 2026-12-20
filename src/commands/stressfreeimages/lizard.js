const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("lizard").setDescription("replies with random lizard image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.lizard();
        const lizard = new EmbedBuilder()
            .setTitle("A lizard image")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [lizard] });
    },
};