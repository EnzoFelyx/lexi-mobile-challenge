const path = require('path');
const { getDefaultConfig } = require('expo/metro-config');
const { withNativeWind } = require('nativewind/metro');

const config = getDefaultConfig(__dirname);

// Migrations do Drizzle: o Metro precisa resolver os arquivos .sql.
config.resolver.sourceExts.push('sql');
// SQLite em WebAssembly, usado só na web.
config.resolver.assetExts.push('wasm');

const webFile = (file) => path.join(__dirname, 'src/web', file);
const waSqliteFile = (file) =>
  path.join(path.dirname(require.resolve('expo-sqlite/package.json')), 'web/wa-sqlite', file);

const WEB_MODULES = {
  // O pacote não publica estes arquivos no "exports": o caminho é o de dentro da pasta dele.
  'lexi-wa-sqlite': waSqliteFile('wa-sqlite.js'),
  'lexi-wa-sqlite.wasm': waSqliteFile('wa-sqlite.wasm'),
  // Na web, o "exports" do tslib (usado pela tsyringe) leva a um arquivo que o Metro não interpreta.
  tslib: path.join(path.dirname(require.resolve('tslib')), 'tslib.es6.js'),
};
// Só para o código do app: o react-native-web com Alert e tema escolhido (o Babel do Expo troca o
// import de 'react-native' por estes caminhos). Os pacotes recebem o original.
const WEB_APP_MODULES = {
  'react-native': webFile('reactNative.tsx'),
  'react-native-web/dist/index': webFile('reactNative.tsx'),
  'react-native-web/dist/exports/Alert': webFile('dialogs/alertModule.ts'),
  'react-native-web/dist/exports/Appearance': webFile('appearance/appearanceModule.ts'),
  'react-native-web/dist/exports/useColorScheme': webFile('appearance/useColorSchemeModule.ts'),
};
const WEB_STACK_VIEW = webFile('navigation/NativeStackView.tsx');
const EXPO_STACK_VIEW = path.join('native-stack', 'views', 'NativeStackView.js');
const APP_SOURCE = path.join(__dirname, 'src') + path.sep;

// Só na web: o que é nativo troca de arquivo aqui, e as telas continuam as mesmas.
config.resolver.resolveRequest = (context, moduleName, platform) => {
  if (platform !== 'web') return context.resolveRequest(context, moduleName, platform);

  if (WEB_MODULES[moduleName]) {
    return context.resolveRequest(context, WEB_MODULES[moduleName], platform);
  }
  if (WEB_APP_MODULES[moduleName] && context.originModulePath.startsWith(APP_SOURCE)) {
    return { type: 'sourceFile', filePath: WEB_APP_MODULES[moduleName] };
  }
  const resolved = context.resolveRequest(context, moduleName, platform);
  // A pilha do Expo Router não tem folhas nem animação na web.
  if (resolved.type === 'sourceFile' && resolved.filePath.endsWith(EXPO_STACK_VIEW)) {
    return { type: 'sourceFile', filePath: WEB_STACK_VIEW };
  }
  return resolved;
};

module.exports = withNativeWind(config, { input: './src/global.css' });
