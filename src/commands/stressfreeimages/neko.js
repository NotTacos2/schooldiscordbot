const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("neko").setDescription("replies with random cute neko girl! (stress free)"),
    async execute(interaction) {
        let owo = await neko.neko();
        const nekogirl = new EmbedBuilder()
            .setTitle("A neko image")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [nekogirl] });
    },
};