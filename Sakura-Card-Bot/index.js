import { makeWASocket, DisconnectReason, useMultiFileAuthState } from '@whiskeysockets/baileys';
import { Boom } from '@hapi/boom';
import qrcode from 'qrcode-terminal';
import chalk from 'chalk';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import handler from './handler.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function conectar() {
    const { state, saveCreds } = await useMultiFileAuthState('session');
    
    const sock = makeWASocket({
        printQRInTerminal: false,
        auth: state,
        logger: undefined,
        browser: ['Sakura Card Bot', 'Chrome', '1.0.0']
    });

    // Guardar credenciales al actualizarse
    sock.ev.on('creds.update', saveCreds);

    // Manejo de conexión
    sock.ev.on('connection.update', async (update) => {
        const { connection, lastDisconnect, qr } = update;
        
        if (qr) {
            console.log(chalk.yellow('🌸 Escanea este código QR con WhatsApp:'));
            qrcode.generate(qr, { small: true });
        }

        if (connection === 'close') {
            const reason = new Boom(lastDisconnect?.error)?.output.statusCode;
            const reconnect = reason !== DisconnectReason.loggedOut;
            console.log(chalk.red(`❌ Conexión cerrada. Reconectando: ${reconnect}`));
            
            if (reconnect) {
                setTimeout(conectar, 2000);
            } else {
                console.log(chalk.red('🚫 Sesión terminada. Borra la carpeta session para reiniciar.'));
                process.exit(0);
            }
        } else if (connection === 'open') {
            console.log(chalk.greenBright('✅ ¡Conexión exitosa! Sakura Card Bot está en línea 🌸'));
        }
    });

    // Manejo de mensajes
    sock.ev.on('messages.upsert', async (m) => {
        await handler(sock, m);
    });

    return sock;
}

// Iniciar el bot
conectar().catch(console.error);
