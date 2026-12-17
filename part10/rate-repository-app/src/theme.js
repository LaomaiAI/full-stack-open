import { Platform } from 'react-native';
const theme = {
  colors: { textPrimary: '#24292e', textSecondary: '#586069', primary: '#0366d6', error: '#d73a4a', appBarBackground: '#24292e', appBarText: '#ffffff', background: '#e1e4e8', card: '#ffffff' },
  fontSizes: { body: 14, subheading: 16, heading: 18 },
  fonts: { main: Platform.select({ ios: 'System', android: 'Roboto', default: 'System' }) },
  fontWeights: { normal: '400', bold: '700' }
};
export default theme;
