import { StyleSheet, View } from 'react-native';
import theme from '../theme';
import Text from './Text';
import Button from './Button';
const styles = StyleSheet.create({
  container: { backgroundColor: theme.colors.card, padding: 16, flexDirection: 'row' },
  rating: { width: 48, height: 48, borderRadius: 24, borderWidth: 2, borderColor: theme.colors.primary, alignItems: 'center', justifyContent: 'center', marginRight: 12 },
  body: { flex: 1 },
  actions: { flexDirection: 'row', gap: 8, marginTop: 12 }
});
export const formatDate = (iso) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? '' : `${String(d.getDate()).padStart(2, '0')}.${String(d.getMonth() + 1).padStart(2, '0')}.${d.getFullYear()}`;
};
const ReviewItem = ({ review, showActions = false, onViewRepository, onDelete }) => (
  <View style={styles.container}>
    <View style={styles.rating}><Text color="primary" fontWeight="bold">{review.rating}</Text></View>
    <View style={styles.body}>
      <Text fontWeight="bold">{showActions ? review.repository.fullName : review.user.username}</Text>
      <Text color="secondary" style={{ marginVertical: 4 }}>{formatDate(review.createdAt)}</Text>
      <Text>{review.text}</Text>
      {showActions ? (
        <View style={styles.actions}>
          <Button style={{ flex: 1 }} onPress={onViewRepository}>View repository</Button>
          <Button variant="danger" style={{ flex: 1 }} onPress={onDelete}>Delete review</Button>
        </View>) : null}
    </View>
  </View>
);
export default ReviewItem;
