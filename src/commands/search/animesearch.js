const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const malScraper = require("mal-scraper");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("animesearch")
        .setDescription("get info about your anime!")
        .addStringOption((option) => option.setName("anime").setDescription("what anime do you want to search?").setRequired(true)),
    async execute(interaction) {
        const anime = interaction.options.getString("anime");
        malScraper.getInfoFromName(anime)
        .then(async (data) => {
            const embed = new EmbedBuilder()
                .setTitle(`Search result for ${anime}`)
                .addFields({ name: "English Title", value: data.englishTitle, inline: true})
                .addFields({ name: "Type", value: data.type, inline: true})
                .addFields({ name: "Episodes", value: data.episodes, inline: true})
                .addFields({ name: "Rating", value: data.rating, inline: true})
                .addFields({ name: "Aired", value: data.aired, inline: true})
                .addFields({ name: "Score", value: data.score, inline: true})
                .addFields({ name: "Score Stats", value: data.scoreStats, inline: true})
                .addFields({ name: "Link", value: data.url, inline: false});
            await interaction.reply({ embeds: [embed] });
        })
    }
}