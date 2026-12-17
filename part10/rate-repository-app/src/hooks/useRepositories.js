import { useQuery } from '@apollo/client';
import { GET_REPOSITORIES } from '../graphql/queries';
const useRepositories = (variables = {}) => {
  const { data, loading, fetchMore, refetch, ...rest } = useQuery(GET_REPOSITORIES, {
    variables: { first: 8, ...variables }, fetchPolicy: 'cache-and-network'
  });
  const handleFetchMore = () => {
    const canFetchMore = !loading && data?.repositories?.pageInfo?.hasNextPage;
    if (!canFetchMore) return;
    fetchMore({ variables: { after: data.repositories.pageInfo.endCursor, first: 8, ...variables } });
  };
  return { repositories: data?.repositories, loading, fetchMore: handleFetchMore, refetch, ...rest };
};
export default useRepositories;
