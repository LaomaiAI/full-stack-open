import { FlatList, Pressable, StyleSheet, View } from 'react-native';
import { useNavigate } from 'react-router-native';
import RepositoryItem from './RepositoryItem';
import Text from './Text';
import TextInput from './TextInput';
import theme from '../theme';
export const SORT_OPTIONS = [
  { label: 'Latest repositories', value: 'latest', orderBy: 'CREATED_AT', orderDirection: 'DESC' },
  { label: 'Highest rated repositories', value: 'highest', orderBy: 'RATING_AVERAGE', orderDirection: 'DESC' },
  { label: 'Lowest rated repositories', value: 'lowest', orderBy: 'RATING_AVERAGE', orderDirection: 'ASC' }
];
const styles = StyleSheet.create({
  separator: { height: 10 },
  header: { backgroundColor: theme.colors.card, padding: 12 },
  sortRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  sortOption: { borderWidth: 1, borderColor: theme.colors.primary, borderRadius: 16, paddingHorizontal: 10, paddingVertical: 6 },
  sortSelected: { backgroundColor: theme.colors.primary }
});
const ItemSeparator = () => <View style={styles.separator} />;
const RepositoryListContainer = ({ repositories, onEndReach, searchKeyword, setSearchKeyword, sort, setSort }) => {
  const navigate = useNavigate();
  const nodes = repositories ? repositories.edges.map((e) => e.node) : [];
  const header = (
    <View style={styles.header}>
      <TextInput placeholder="Search" value={searchKeyword} onChangeText={setSearchKeyword} testID="searchInput" />
      <View style={styles.sortRow}>
        {SORT_OPTIONS.map((option) => {
          const selected = sort === option.value;
          return (
            <Pressable key={option.value} onPress={() => setSort(option.value)} style={[styles.sortOption, selected && styles.sortSelected]}>
              <Text style={selected ? { color: '#fff' } : null}>{option.label}</Text>
            </Pressable>);
        })}
      </View>
    </View>);
  return (
    <FlatList
      data={nodes}
      ItemSeparatorComponent={ItemSeparator}
      ListHeaderComponent={header}
      onEndReached={onEndReach}
      onEndReachedThreshold={0.5}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Pressable onPress={() => navigate(`/${item.id}`)}><RepositoryItem item={item} /></Pressable>)}
    />);
};
export default RepositoryListContainer;
