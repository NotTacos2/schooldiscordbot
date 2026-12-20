const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const client = require('nekos.life');
const neko = new client();

module.exports = {
    data: new SlashCommandBuilder().setName("foxgirl").setDescription("replies with random fox girl image! (stress free)"),
    async execute(interaction) {
        let owo = await neko.foxGirl();
        const foxGirl = new EmbedBuilder()
            .setTitle("A random Fox Girl Image")
            .setImage(owo.url)
            .setColor("Blue")
            .setURL(owo.url)
            .setTimestamp();
        await interaction.reply({ embeds: [foxGirl] });
    },
};