// Plugin: Carta Aleatoria de Sakura
const cartas = [
    { nombre: 'El Vuelo (The Fly)', poder: 'Permite volar y levitar' },
    { nombre: 'La Sombra (The Shadow)', poder: 'Controla las sombras' },
    { nombre: 'El Agua (The Watery)', poder: 'Domina el elemento agua' },
    { nombre: 'El Fuego (The Firey)', poder: 'Controla el fuego' },
    { nombre: 'La Tierra (The Earthy)', poder: 'Manipula la tierra' },
    { nombre: 'El Viento (The Windy)', poder: 'Controla el viento' },
    { nombre: 'El Trueno (The Thunder)', poder: 'Genera electricidad' },
    { nombre: 'La Flecha (The Arrow)', poder: 'Da precisión infalible' },
    { nombre: 'La Espada (The Sword)', poder: 'Revela la verdad' },
    { nombre: 'El Espejo (The Mirror)', poder: 'Crea ilusiones y reflejos' },
    { nombre: 'La Luz (The Light)', poder: 'Ilumina la oscuridad' },
    { nombre: 'La Oscuridad (The Dark)', poder: 'Oculta en tinieblas' },
    { nombre: 'El Amor (The Love)', poder: 'Hace sentir amor' },
    { nombre: 'La Esperanza (The Hope)', poder: 'Trae esperanza y renovación' }
];

export default {
    command: ['carta', 'card', 'sakura'],
    description: 'Saca una carta aleatoria de Sakura',
    category: 'sakura',
    run: async (sock, message, { from }) => {
        const random = cartas[Math.floor(Math.random() * cartas.length)];
        
        const respuesta = `
╭━━━🎴 *CARTA SAKURA* 🎴━━━┈⊷
┃✨ *Nombre:* ${random.nombre}
┃⚡ *Poder:* ${random.poder}
┣━━━━━━━━━━━━━━━━━━━━┈⊷
┃ ¡La carta te ha elegido! 🌸
╰━━━━━━━━━━━━━━━━━━━━┈⊷
        `.trim();
        
        await sock.sendMessage(from, { text: respuesta }, { quoted: message });
    }
};
