import { useState } from 'react';
import { useDebounce } from 'use-debounce';
import useRepositories from '../hooks/useRepositories';
import RepositoryListContainer, { SORT_OPTIONS } from './RepositoryListContainer';
const RepositoryList = () => {
  const [searchKeyword, setSearchKeyword] = useState('');
  const [debouncedKeyword] = useDebounce(searchKeyword, 500);
  const [sort, setSort] = useState('latest');
  const selected = SORT_OPTIONS.find((o) => o.value === sort) ?? SORT_OPTIONS[0];
  const { repositories, fetchMore } = useRepositories({
    orderBy: selected.orderBy, orderDirection: selected.orderDirection,
    searchKeyword: debouncedKeyword || undefined
  });
  return <RepositoryListContainer repositories={repositories} onEndReach={fetchMore}
    searchKeyword={searchKeyword} setSearchKeyword={setSearchKeyword} sort={sort} setSort={setSort} />;
};
export default RepositoryList;
