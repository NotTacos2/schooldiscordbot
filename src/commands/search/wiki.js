const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const axios = require("axios");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("wiki")
        .setDescription("search anything on wikipedia!")
        .addStringOption((option) => option.setName("context").setDescription("what would you like to search?").setRequired(true)),
    async execute(interaction) {
        const context = interaction.options.getString("context");
        const wiki = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(context)}`;
        try {
            const response = await axios.get(wiki, {
                headers: {
                    "User-Agent": "School discord bot made for hack club's phantom"
                }
            });
            const data = response.data;
            if (data.type === 'disambiguation') { // this prob won't be needed but just in case
                const embed = new EmbedBuilder()
                    .setTitle(data.title)
                    .setDescription(`${data.extract}`)
                await interaction.reply({ embeds: [embed] });
            } else {
                const embed = new EmbedBuilder()
                    .setTitle(data.title)
                    .setDescription(`${data.extract}`)
                await interaction.reply({ embeds: [embed] });
            }
        } catch (error) {
            console.log(error);
            await interaction.reply("Error searching wikipedia!");
        }
    }
}