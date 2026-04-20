// Plugin: Ping (Latencia)
export default {
    command: ['ping', 'speed', 'latencia'],
    description: 'Muestra la latencia del bot',
    category: 'general',
    run: async (sock, message, { from }) => {
        const start = Date.now();
        await sock.sendMessage(from, { text: '🏓 Midiendo...' }, { quoted: message });
        const end = Date.now();
        const ping = end - start;
        
        await sock.sendMessage(from, { 
            text: `🌸 *Ping:* ${ping}ms\n✨ ¡El bot responde rápido como el viento!` 
        }, { quoted: message });
    }
};
