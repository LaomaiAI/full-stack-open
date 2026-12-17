import { render, screen } from '@testing-library/react';
import RepositoryListContainer from '../src/components/RepositoryListContainer';
import { formatCount } from '../src/components/RepositoryItem';
describe('RepositoryListContainer (10.17)', () => {
  const repositories = { totalCount: 2, pageInfo: { hasNextPage: false, endCursor: null }, edges: [
    { cursor: '1', node: { id: 'jaredpalmer.formik', fullName: 'jaredpalmer/formik', description: 'Build forms in React, without the tears', language: 'TypeScript', forksCount: 1589, stargazersCount: 21553, ratingAverage: 88, reviewCount: 4, ownerAvatarUrl: 'https://avatars2.githubusercontent.com/u/4060187?v=4' } },
    { cursor: '2', node: { id: 'rails.rails', fullName: 'rails/rails', description: 'Ruby on Rails', language: 'Ruby', forksCount: 18349, stargazersCount: 45377, ratingAverage: 100, reviewCount: 2, ownerAvatarUrl: 'https://avatars1.githubusercontent.com/u/4223?v=4' } }
  ] };
  it('renders repository information correctly', () => {
    render(<RepositoryListContainer repositories={repositories} searchKeyword="" setSearchKeyword={() => {}} sort="latest" setSort={() => {}} />);
    expect(screen.getAllByTestId('repositoryItem')).toHaveLength(2);
    expect(screen.getByText('jaredpalmer/formik')).toBeInTheDocument();
    expect(screen.getByText('Build forms in React, without the tears')).toBeInTheDocument();
    expect(screen.getByText('TypeScript')).toBeInTheDocument();
    expect(screen.getByText('rails/rails')).toBeInTheDocument();
    expect(screen.getByText('Ruby on Rails')).toBeInTheDocument();
    expect(screen.getByText('Ruby')).toBeInTheDocument();
    const [first, second] = screen.getAllByTestId('repositoryItem');
    expect(first).toHaveTextContent('21.6k'); expect(first).toHaveTextContent('1.6k');
    expect(first).toHaveTextContent('4'); expect(first).toHaveTextContent('88');
    expect(second).toHaveTextContent('45.4k'); expect(second).toHaveTextContent('18.3k');
    expect(second).toHaveTextContent('2'); expect(second).toHaveTextContent('100');
  });
  it('formats counts like the course examples', () => {
    expect(formatCount(21553)).toBe('21.6k');
    expect(formatCount(1000)).toBe('1k');
    expect(formatCount(999)).toBe('999');
  });
});
