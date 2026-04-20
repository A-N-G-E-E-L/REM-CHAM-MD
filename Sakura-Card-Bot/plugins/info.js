// Plugin: Información del Bot
export default {
    command: ['info', 'bot', 'estado'],
    description: 'Muestra información del bot',
    category: 'general',
    run: async (sock, message, { from }) => {
        const info = `
╭━━━🌸 *INFO DEL BOT* 🌸━━━┈⊷
┃🤖 *Nombre:* ${global.nombreBot}
┃👑 *Dueño:* ${global.nombreOwner}
┃📦 *Versión:* ${global.versi}
┃✨ *Estado:* Activo
┃🎴 *Tema:* Card Captor Sakura
┣━━━━━━━━━━━━━━━━━━━━┈⊷
┃ Creado con magia y código 💻
╰━━━━━━━━━━━━━━━━━━━━┈⊷
        `.trim();
        
        await sock.sendMessage(from, { text: info }, { quoted: message });
    }
};
