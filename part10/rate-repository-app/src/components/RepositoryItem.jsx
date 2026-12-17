import { Image, StyleSheet, View } from 'react-native';
import theme from '../theme';
import Text from './Text';
import Button from './Button';
export const formatCount = (value) => {
  const n = Number(value) || 0;
  if (Math.abs(n) < 1000) return String(n);
  return `${(n / 1000).toFixed(1).replace(/\.0$/, '')}k`;
};
const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.card, padding: 16 },
  header: { flexDirection: 'row', marginBottom: 12 },
  avatar: { width: 48, height: 48, borderRadius: 4, marginRight: 12 },
  info: { flex: 1 },
  language: { alignSelf: 'flex-start', backgroundColor: theme.colors.primary, borderRadius: 4, paddingHorizontal: 8, paddingVertical: 4, marginTop: 6 },
  stats: { flexDirection: 'row', justifyContent: 'space-around' },
  stat: { alignItems: 'center' }
});
const Stat = ({ value, label, testID }) => (
  <View style={styles.stat}><Text fontWeight="bold" testID={testID}>{formatCount(value)}</Text><Text color="secondary">{label}</Text></View>
);
const RepositoryItem = ({ item, showUrlButton = false, onOpenUrl }) => (
  <View testID="repositoryItem" style={styles.container}>
    <View style={styles.header}>
      <Image style={styles.avatar} source={{ uri: item.ownerAvatarUrl }} />
      <View style={styles.info}>
        <Text fontWeight="bold" fontSize="subheading">{item.fullName}</Text>
        <Text color="secondary" style={{ marginTop: 4 }}>{item.description}</Text>
        <View style={styles.language}><Text style={{ color: '#fff' }}>{item.language}</Text></View>
      </View>
    </View>
    <View style={styles.stats}>
      <Stat value={item.stargazersCount} label="Stars" testID="stargazersCount" />
      <Stat value={item.forksCount} label="Forks" testID="forksCount" />
      <Stat value={item.reviewCount} label="Reviews" testID="reviewCount" />
      <Stat value={item.ratingAverage} label="Rating" testID="ratingAverage" />
    </View>
    {showUrlButton ? <Button style={{ marginTop: 16 }} onPress={onOpenUrl}>Open in GitHub</Button> : null}
  </View>
);
export default RepositoryItem;
