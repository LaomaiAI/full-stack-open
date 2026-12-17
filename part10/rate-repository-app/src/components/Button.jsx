import { Pressable, StyleSheet } from 'react-native';
import theme from '../theme';
import Text from './Text';
const styles = StyleSheet.create({
  button: { backgroundColor: theme.colors.primary, padding: 14, borderRadius: 4, alignItems: 'center' },
  danger: { backgroundColor: theme.colors.error },
  secondary: { backgroundColor: theme.colors.textSecondary }
});
const Button = ({ children, variant, style, ...props }) => (
  <Pressable style={[styles.button, variant === 'danger' && styles.danger, variant === 'secondary' && styles.secondary, style]} {...props}>
    <Text fontWeight="bold" style={{ color: '#fff' }}>{children}</Text>
  </Pressable>
);
export default Button;
