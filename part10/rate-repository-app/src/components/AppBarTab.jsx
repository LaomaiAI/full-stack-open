import { Pressable, StyleSheet } from 'react-native';
import { Link } from 'react-router-native';
import Text from './Text';
const styles = StyleSheet.create({ tab: { paddingHorizontal: 12, paddingVertical: 16 } });
const AppBarTab = ({ children, to, onPress }) => {
  const content = <Text fontWeight="bold" fontSize="subheading" style={{ color: '#fff' }}>{children}</Text>;
  if (to) return <Link to={to} component={Pressable} style={styles.tab}>{content}</Link>;
  return <Pressable onPress={onPress} style={styles.tab}>{content}</Pressable>;
};
export default AppBarTab;
