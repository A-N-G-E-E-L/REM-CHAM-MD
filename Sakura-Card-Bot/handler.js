import fs from 'fs';
import path from 'path';
import chalk from 'chalk';

// Cargar todos los plugins dinámicamente
const plugins = [];
const pluginsDir = './plugins';

if (fs.existsSync(pluginsDir)) {
    const files = fs.readdirSync(pluginsDir).filter(f => f.endsWith('.js'));
    
    for (const file of files) {
        try {
            const plugin = await import(`./plugins/${file}`);
            if (plugin.default) {
                plugins.push(plugin.default);
                console.log(chalk.cyan(`🃏 Plugin cargado: ${file}`));
            }
        } catch (e) {
            console.error(chalk.red(`Error cargando ${file}:`, e.message));
        }
    }
}

export default async function handler(sock, m) {
    // Ignorar mensajes propios o sin texto/comandos
    if (!m.messages || m.type !== 'notify') return;
    
    const message = m.messages[0];
    if (!message.message) return;

    const from = message.key.remoteJid;
    const sender = message.key.participant || from;
    const body = message.message.conversation || 
                 message.message.extendedTextMessage?.text || '';
    
    // Obtener prefijo y comando
    const prefix = global.prefijo.find(p => body.startsWith(p)) || '';
    if (!prefix) return; // No es un comando
    
    const command = body.slice(prefix.length).trim().split(/ +/)[0].toLowerCase();
    const args = body.slice(prefix.length + command.length).trim().split(/ +/);
    const text = args.join(' ');

    // Buscar el plugin que coincide con el comando
    for (const plugin of plugins) {
        if (plugin.command && (plugin.command === command || (Array.isArray(plugin.command) && plugin.command.includes(command)))) {
            
            // Verificar si es solo para dueños
            if (plugin.owner && !global.owner.includes(sender.split('@')[0])) {
                await sock.sendMessage(from, { text: '⛔ Este comando es solo para el dueño del bot.' }, { quoted: message });
                return;
            }

            try {
                await plugin.run(sock, message, { from, sender, body, args, text, prefix, command });
            } catch (e) {
                console.error(chalk.red(`Error en comando ${command}:`), e);
                await sock.sendMessage(from, { text: `❌ Error al ejecutar el comando: ${e.message}` }, { quoted: message });
            }
            return; // Comando ejecutado
        }
    }
}
