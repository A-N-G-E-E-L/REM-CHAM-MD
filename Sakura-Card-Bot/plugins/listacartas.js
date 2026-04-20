// Plugin: Lista de Cartas
const cartas = [
    'El Vuelo (The Fly)', 'La Sombra (The Shadow)', 'El Agua (The Watery)',
    'El Fuego (The Firey)', 'La Tierra (The Earthy)', 'El Viento (The Windy)',
    'El Trueno (The Thunder)', 'La Flecha (The Arrow)', 'La Espada (The Sword)',
    'El Espejo (The Mirror)', 'La Luz (The Light)', 'La Oscuridad (The Dark)',
    'El Amor (The Love)', 'La Esperanza (The Hope)', 'El Árbol (The Tree)',
    'La Nieve (The Snow)', 'La Lluvia (The Rain)', 'La Tormenta (The Storm)',
    'La Nube (The Cloud)', 'El Laberinto (The Maze)', 'El Tiempo (The Time)'
];

export default {
    command: ['cartas', 'listacartas', 'cards'],
    description: 'Muestra la lista de todas las cartas disponibles',
    category: 'sakura',
    run: async (sock, message, { from }) => {
        let lista = '╭━━━🎴 *TODAS LAS CARTAS* 🎴━━━┈⊷\n';
        
        cartas.forEach((carta, index) => {
            lista += `┃ ${index + 1}. ${carta}\n`;
        });
        
        lista += '╰━━━━━━━━━━━━━━━━━━━━┈⊷';
        
        await sock.sendMessage(from, { text: lista }, { quoted: message });
    }
};
