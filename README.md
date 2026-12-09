# Gymcora

Gymcora es una app de prueba interna para registrar rutinas por bloques, entrenamientos, series, medidas corporales e historial. Está hecha con Expo, React Native, TypeScript y Expo Router.

## Datos y modo sin conexión

- Una instalación nueva comienza vacía; creá un bloque y agregá ejercicios para empezar.
- Los bloques, ejercicios, objetivos, notas, sesiones en curso y finalizadas, series, medidas y preferencias se guardan localmente con AsyncStorage.
- Android e iOS guardan los datos en el dispositivo. La web conserva sus datos en el almacenamiento local del navegador; no se sincronizan entre dispositivos.
- La app puede registrar y consultar datos sin conexión. No incluye cuentas, base de datos en la nube ni sincronización.
- Las actualizaciones conservan los datos de usuario y la sesión en curso; no se reinicia el almacenamiento local.
- Los pesos se guardan en kg y se convierten solo al mostrarlos en kg o lb.

## Abrir durante el desarrollo

Desde PowerShell, en esta carpeta:

```powershell
npm install
npm run web
```

Para abrir en Expo Go, ejecutá `npx expo start` y escaneá el QR. Si la red local bloquea la conexión, probá `npx expo start --tunnel`.

## APK interna

El proyecto ya está vinculado al proyecto EAS existente. Para generar una APK de prueba:

```powershell
npx eas-cli@latest login
npx eas-cli@latest whoami
npx eas-cli@latest build --platform android --profile preview
```

El perfil `preview` usa distribución interna, genera un APK e incrementa automáticamente el `versionCode`. Conservá las credenciales Android existentes; no generes ni reemplaces la clave. Al terminar, EAS ofrece un enlace de instalación para compartir con los testers.

La primera APK no incluía Expo Updates. Cada tester debe instalar esta segunda APK antes de recibir futuras actualizaciones OTA.

## Publicar una actualización futura

Cuando el APK nuevo ya esté instalado por los testers, publicá cambios compatibles con:

```powershell
npx eas-cli@latest update --channel preview --message "Descripción del cambio"
```

Para probarla, abrí la APK `preview` con conexión, forzá el cierre y volvé a abrirla; si hace falta, repetí una vez para que descargue y aplique la actualización. Confirmá en pantalla el cambio incluido en el mensaje.

Los cambios de JavaScript, estilos y recursos pueden distribuirse por OTA cuando son compatibles con el runtime. Los cambios de dependencias nativas o de configuración que afecten el binario requieren una nueva APK y una versión nativa/runtime compatible.

## Estructura

- `src/app/`: rutas de Expo Router.
- `src/components/`: navegación y componentes de interfaz.
- `src/state/`: preferencias y datos locales persistentes.
- `src/hooks/`: tema y preferencias.
- `assets/images/`: icono y recursos visuales de Gymcora.
