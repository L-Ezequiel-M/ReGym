# Entrena - prototipo

Prototipo multiplataforma de registro de entrenamiento, hecho con Expo, React Native, TypeScript y Expo Router.

## Requisitos

- Node.js LTS y npm.
- Para teléfono físico: Expo Go en Android o iOS.
- Para navegador: un navegador moderno.
- Android Studio es opcional para usar un emulador Android. Xcode y macOS son necesarios para el simulador iOS; no hacen falta para probar en un iPhone físico.

## Iniciar

Desde PowerShell, en esta carpeta:

  npm install
  npm run web

Para abrir la app en un teléfono:

  npx expo start

Escaneá el QR desde Expo Go en Android. En iPhone, escanealo con la cámara y abrilo en Expo Go. El teléfono y la computadora deben estar en la misma red Wi-Fi. Si la red bloquea la conexión local, probá:

  npx expo start --tunnel

La primera conexión con Expo Go en un iPhone físico puede pedir iniciar sesión con una cuenta Expo gratuita tanto en el CLI como en Expo Go. Esa cuenta es para la herramienta de vista previa; el prototipo no incluye cuentas de usuario.

## Qué incluye

- Inicio con acceso a comenzar una sesión y registrar medidas.
- Categorías editables y reordenables; biblioteca de ejercicios con búsqueda, creación, edición y baja conservando el historial.
- Sesiones con fecha elegible, que permanecen activas al cambiar de sección, ejercicios reordenables, series editables, duplicación y eliminación.
- Historial con edición de sesiones y medidas corporales.
- Gráficos de peso, grasa corporal y fuerza basados en los registros guardados.
- Adaptación a tema claro u oscuro según el dispositivo.
- Datos locales de demostración marcados como DEMO y registros propios marcados como locales.

Las rutinas, sesiones, series y mediciones se guardan localmente con AsyncStorage: en Android/iOS en el dispositivo, y en web en el almacenamiento local del navegador. Se cargan los ejemplos solo cuando no existe un guardado previo; las siguientes aperturas no reemplazan los datos creados. No hay autenticación, nube ni sincronización entre dispositivos.

En navegador, ejecutar `npm run web`. En teléfono, ejecutar `npx expo start` y abrir el QR con Expo Go. Los datos web y móviles se guardan por separado en cada dispositivo.

## Carpetas

- src/app/: rutas de Expo Router.
- src/components/: navegación y piezas de interfaz.
- src/data/: datos de demostración.
- src/state/: estado local del prototipo.
- src/hooks/: tema del dispositivo.
- src/types.ts: tipos de datos.
