import { useQuery } from '@apollo/client';
import { GET_REPOSITORY } from '../graphql/queries';
const useRepository = (id) => {
  const { data, loading, fetchMore, refetch, ...rest } = useQuery(GET_REPOSITORY, { variables: { id, first: 8 }, fetchPolicy: 'cache-and-network' });
  const handleFetchMore = () => {
    const canFetchMore = !loading && data?.repository?.reviews?.pageInfo?.hasNextPage;
    if (!canFetchMore) return;
    fetchMore({ variables: { id, after: data.repository.reviews.pageInfo.endCursor, first: 8 } });
  };
  return { repository: data?.repository, loading, fetchMore: handleFetchMore, refetch, ...rest };
};
export default useRepository;
