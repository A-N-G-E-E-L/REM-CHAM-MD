import { fileURLToPath } from 'url';
import { join, dirname } from 'path';
import fs from 'fs';
import chalk from 'chalk';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Configuración Global del Bot
global.owner = ['1234567890']; // Reemplaza con tu número de dueño
global.prefijo = ['.', '/', '#']; // Prefijos para los comandos
global.nombreBot = 'Sakura Card Bot 🌸';
global.nombreOwner = 'Master';
global.versi = '1.0.0';

// Rutas
global.dir = {
    base: __dirname,
    plugins: join(__dirname, 'plugins'),
    lib: join(__dirname, 'lib'),
    tmp: join(__dirname, 'tmp'),
    session: join(__dirname, 'session'),
    database: join(__dirname, 'database.json')
};

// Base de Datos Simple
let data = {};
if (fs.existsSync(global.dir.database)) {
    try {
        data = JSON.parse(fs.readFileSync(global.dir.database, 'utf8'));
    } catch (e) {
        console.error(chalk.red('Error al leer la base de datos:', e));
    }
}

global.db = {
    data: data,
    save: () => {
        fs.writeFileSync(global.dir.database, JSON.stringify(data, null, 2));
    },
    get: (key) => data[key] || {},
    set: (key, value) => {
        data[key] = value;
        global.db.save();
    }
};

// Inicializar DB si está vacía
if (!data.users) global.db.set('users', {});
if (!data.chats) global.db.set('chats', {});

console.log(chalk.greenBright('✨ Configuración de Sakura Card Bot cargada correctamente.'));
