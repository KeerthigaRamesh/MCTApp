 import {LogBox} from 'react-native';

import {AppRegistry} from 'react-native';
import App from './src/App';
import {name as appName} from './app.json';
console.log("Pnavigation","index called ");
LogBox.ignoreAllLogs(false);
ErrorUtils.setGlobalHandler((error, isFatal) => {
  console.error('Global JS error:', error, 'isFatal:', isFatal);
});
AppRegistry.registerComponent(appName, () => App);
