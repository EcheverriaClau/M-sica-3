# PWA Music Player 5.0

🎵 Reproductor de música progresivo web (PWA) con visualizador 3D interactivo.

**URL:** https://echeverriaclau.github.io/M-sica/

## Características

✨ **Visualizador 3D Interactivo**
- Campo de energía con 10,000 puntos 3D
- Colores armónicos morado ↔ verde agua
- Reactividad en tiempo real al audio
- Efectos de remolino con clics
- Optimizado para móvil

🎵 **Reproductor Completo**
- Carga archivos de audio (MP3, WAV, OGG, M4A, FLAC)
- Playlist interactiva con scroll horizontal
- Controles: Play, Pausa, Anterior, Siguiente
- Shuffle y Repeat
- Control de volumen
- Barra de progreso

📱 **PWA Instalable**
- Instala en teléfono, tablet, PC
- Funciona sin conexión
- Service Worker con caché inteligente
- Notch support (safe-area-inset)
- Soporte para dark mode

🎨 **Diseño Responsive**
- Totalmente adaptable a cualquier pantalla
- Optimizado para touch
- Interfaz moderna y fluida
- Smooth animations

## Instalación Rápida

### En Android
1. Abre en Chrome: https://echeverriaclau.github.io/M-sica/
2. Toca el botón "⬇️ Instalar" o usa el menú (⋮) > Instalar aplicación
3. ¡Listo! Ahora está en tu home

### En iOS
1. Abre en Safari: https://echeverriaclau.github.io/M-sica/
2. Toca Compartir (↗️) > Añadir a pantalla de inicio
3. ¡Listo! Se abrirá como app

### En Desktop
1. Abre en Chrome/Edge: https://echeverriaclau.github.io/M-sica/
2. Toca el botón de instalación en la barra de direcciones
3. ¡Listo! Acceso rápido en el escritorio

## Uso

1. **Cargar Canciones:** Toca "📁 Cargar Canciones" y selecciona tus archivos de audio
2. **Reproducir:** Presiona ▶️ para iniciar la música
3. **Visualizador:** Mueve el ratón/dedo sobre la pantalla y toca para crear efectos
4. **Controles:** Usa los botones para controlar la reproducción

## Características Técnicas

- **Three.js:** Visualizador 3D WebGL
- **Web Audio API:** Análisis de audio en tiempo real
- **Service Workers:** Funcionamiento offline
- **Progressive Web App:** PWA estándar W3C
- **Responsive:** Optimizado para todos los tamaños
- **Mobile First:** Diseño pensado para dispositivos

## Archivos

```
M-sica/
├── index.html       - Página principal
├── app.js           - Lógica del reproductor
├── energy.js        - Visualizador 3D
├── manifest.json    - Configuración PWA
├── sw.js            - Service Worker
└── README.md        - Este archivo
```

## Requisitos

- Navegador moderno con soporte para:
  - Web Audio API
  - Three.js (CDN)
  - Service Workers
  - Archivos de audio

## Compatible con

✅ Chrome 90+
✅ Firefox 88+
✅ Safari 14+
✅ Edge 90+
✅ Opera 76+

## Notas Importantes

- Los archivos de audio se almacenan en memoria, no en el servidor
- Funciona completamente offline después de la primera instalación
- Soporta todos los formatos de audio que tu navegador pueda reproducir
- El visualizador se adapta automáticamente al tamaño de la pantalla

## Desarrollo

Para contribuir o mejorar:

1. Fork el repositorio
2. Crea una rama para tu feature
3. Haz commit de tus cambios
4. Push a la rama
5. Abre un Pull Request

## Licencia

MIT - Libre para usar, modificar y distribuir

---

**Hecho con ❤️ y mucha música** 🎶
