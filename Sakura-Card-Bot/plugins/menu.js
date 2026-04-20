// Plugin: Menú Principal
export default {
    command: ['menu', 'help', 'comandos'],
    description: 'Muestra el menú de comandos disponibles',
    category: 'general',
    run: async (sock, message, { from, prefix }) => {
        const menu = `
╭━━━🌸 *${global.nombreBot}* 🌸━━━┈⊷
┃✨ ¡Hola! Soy tu bot mágico.
┃
┃🔮 *Comandos Disponibles:*
┃
┃📜 *General*
┃  • ${prefix}menu - Ver este menú
┃  • ${prefix}ping - Ver latencia
┃  • ${prefix}info - Información del bot
┃
┃🎴 *Cartas Sakura*
┃  • ${prefix}carta - Sacar una carta aleatoria
┃  • ${prefix}cartas - Ver lista de cartas
┃
┃🛠️ *Owner*
┃  • ${prefix}save - Guardar base de datos
┃
┣━━━━━━━━━━━━━━━━━━━━┈⊷
┃🌸 Usa ${prefix}help <comando> para más info
╰━━━━━━━━━━━━━━━━━━━━┈⊷
        `.trim();
        
        await sock.sendMessage(from, { text: menu }, { quoted: message });
    }
};
