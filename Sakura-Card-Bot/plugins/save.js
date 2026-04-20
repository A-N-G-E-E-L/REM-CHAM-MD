// Plugin: Guardar Base de Datos (Solo Owner)
export default {
    command: ['save', 'guardar'],
    description: 'Guarda manualmente la base de datos',
    category: 'owner',
    owner: true, // Solo el dueño puede usarlo
    run: async (sock, message, { from }) => {
        try {
            global.db.save();
            await sock.sendMessage(from, { 
                text: '💾 ¡Base de datos guardada exitosamente!\n✨ Todos los cambios han sido almacenados.' 
            }, { quoted: message });
        } catch (e) {
            await sock.sendMessage(from, { 
                text: `❌ Error al guardar: ${e.message}` 
            }, { quoted: message });
        }
    }
};
