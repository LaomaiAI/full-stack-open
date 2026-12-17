import { Alert, FlatList, StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-native';
import useCurrentUser from '../hooks/useCurrentUser';
import useDeleteReview from '../hooks/useDeleteReview';
import ReviewItem from './ReviewItem';
import Text from './Text';
const styles = StyleSheet.create({ separator: { height: 10 } });
const MyReviews = () => {
  const { currentUser, refetch } = useCurrentUser(true);
  const [deleteReview] = useDeleteReview();
  const navigate = useNavigate();
  if (!currentUser) return <Text style={{ padding: 16 }}>Loading...</Text>;
  const reviews = currentUser.reviews ? currentUser.reviews.edges.map((e) => e.node) : [];
  const confirmDelete = (review) => {
    Alert.alert('Delete review', 'Are you sure you want to delete this review?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: async () => { await deleteReview(review.id); await refetch(); } }
    ]);
  };
  return (
    <FlatList
      data={reviews}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      renderItem={({ item }) => (
        <ReviewItem review={item} showActions
          onViewRepository={() => navigate(`/${item.repository.id}`)}
          onDelete={() => confirmDelete(item)} />)}
    />);
};
export default MyReviews;
