import { TextInput as NativeTextInput, StyleSheet } from 'react-native';
import theme from '../theme';
import Text from './Text';
const styles = StyleSheet.create({
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 4, padding: 12, marginBottom: 12, backgroundColor: '#fff' },
  error: { borderColor: theme.colors.error, marginBottom: 4 }
});
const TextInput = ({ error, ...props }) => (
  <>
    <NativeTextInput style={[styles.input, error && styles.error]} placeholderTextColor="#999" {...props} />
    {error ? <Text color="error" style={{ marginBottom: 12 }}>{error}</Text> : null}
  </>
);
export default TextInput;
