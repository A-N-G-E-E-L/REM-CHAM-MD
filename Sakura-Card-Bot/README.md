# 🌸 Sakura Card Bot

Un bot de WhatsApp temático de **Card Captor Sakura** creado con Node.js y Baileys.

## ✨ Características

- 🎴 Comandos relacionados con las cartas de Sakura
- 📜 Menú interactivo y fácil de usar
- 💾 Base de datos JSON simple
- 🔐 Comandos exclusivos para el dueño
- 🚀 Fácil de extender con nuevos plugins

## 📦 Instalación

1. **Clona o navega a la carpeta del bot:**
   ```bash
   cd Sakura-Card-Bot
   ```

2. **Instala las dependencias:**
   ```bash
   npm install
   ```

3. **Configura el dueño:**
   - Abre `config.js`
   - Cambia `'1234567890'` por tu número de WhatsApp (con código de país, sin +)

4. **Ejecuta el bot:**
   ```bash
   npm start
   ```

5. **Escanea el código QR:**
   - Aparecerá un QR en la terminal
   - Ábrelo con WhatsApp > Dispositivos vinculados > Vincular dispositivo

## 🃏 Comandos Disponibles

| Comando | Descripción | Categoría |
|---------|-------------|-----------|
| `.menu` | Muestra el menú de ayuda | General |
| `.ping` | Muestra la latencia del bot | General |
| `.info` | Información del bot | General |
| `.carta` | Saca una carta aleatoria | Sakura |
| `.cartas` | Lista todas las cartas | Sakura |
| `.save` | Guarda la base de datos | Owner |

*Nota: Usa los prefijos `.`, `/` o `#` antes de cada comando.*

## 🛠️ Crear tus propios plugins

1. Crea un archivo `.js` en la carpeta `plugins/`
2. Exporta un objeto con:
   - `command`: Array o string con los nombres del comando
   - `run`: Función asíncrona que recibe `(sock, message, { from, sender, args, text })`

Ejemplo:
```javascript
export default {
    command: ['hola'],
    run: async (sock, message, { from }) => {
        await sock.sendMessage(from, { text: '¡Hola! 🌸' });
    }
};
```

## 📁 Estructura

```
Sakura-Card-Bot/
├── index.js          # Punto de entrada
├── handler.js        # Manejador de mensajes
├── config.js         # Configuración global
├── plugins/          # Comandos del bot
│   ├── menu.js
│   ├── ping.js
│   └── ...
├── lib/              # Funciones utilitarias
├── session/          # Sesión de WhatsApp (auto-generado)
└── database.json     # Base de datos (auto-generado)
```

## ⚠️ Importante

- No compartas tu archivo `session/` con nadie
- Haz backups periódicos de `database.json`
- Este bot es para fines educativos y personales

## 🌟 Créditos

Creado con magia y código 💻🌸
Inspirado en Card Captor Sakura

---
**¡Disfruta capturando cartas!** 🎴✨
