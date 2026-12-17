import { FlatList, Linking, StyleSheet, View } from 'react-native';
import { useParams } from 'react-router-native';
import useRepository from '../hooks/useRepository';
import RepositoryItem from './RepositoryItem';
import ReviewItem from './ReviewItem';
import Text from './Text';
const styles = StyleSheet.create({ separator: { height: 10 } });
const SingleRepository = () => {
  const { id } = useParams();
  const { repository, fetchMore } = useRepository(id);
  if (!repository) return <Text style={{ padding: 16 }}>Loading...</Text>;
  const reviews = repository.reviews ? repository.reviews.edges.map((e) => e.node) : [];
  return (
    <FlatList
      data={reviews}
      onEndReached={fetchMore}
      onEndReachedThreshold={0.5}
      keyExtractor={(item) => item.id}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={() => (
        <View>
          <RepositoryItem item={repository} showUrlButton onOpenUrl={() => Linking.openURL(repository.url)} />
          <View style={styles.separator} />
        </View>)}
      renderItem={({ item }) => <ReviewItem review={item} />}
    />);
};
export default SingleRepository;
