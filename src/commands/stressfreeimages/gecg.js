const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("gecg").setDescription("replies with genetically engineered catgirl image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.gecg();
        const yeaidkanymore = new EmbedBuilder()
            .setTitle("Genetically engineered catgirl Image")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [yeaidkanymore] });
    },
};