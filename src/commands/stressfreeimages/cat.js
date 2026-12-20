const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("cat").setDescription("replies with random cat image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.meow();
        const cat = new EmbedBuilder()
            .setTitle("A cat image")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [cat] });
    },
};