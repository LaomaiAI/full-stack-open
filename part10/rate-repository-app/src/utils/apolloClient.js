import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';
import Constants from 'expo-constants';
const uri = process.env.EXPO_PUBLIC_APOLLO_URI || Constants.expoConfig?.extra?.apolloUri || 'http://localhost:5000/graphql';
const createApolloClient = (authStorage) => {
  const httpLink = createHttpLink({ uri });
  const authLink = setContext(async (_, { headers }) => {
    const token = authStorage ? await authStorage.getAccessToken() : null;
    return { headers: { ...headers, authorization: token ? `Bearer ${token}` : '' } };
  });
  return new ApolloClient({
    link: authLink.concat(httpLink),
    cache: new InMemoryCache({
      typePolicies: {
        Query: { fields: {
          repositories: { keyArgs: ['orderBy', 'orderDirection', 'searchKeyword'],
            merge(existing, incoming, { args }) {
              if (!args?.after) return incoming;
              return { ...incoming, edges: [...(existing?.edges ?? []), ...incoming.edges] };
            } },
          me: { merge: true }
        } },
        Repository: { fields: { reviews: { keyArgs: false,
          merge(existing, incoming, { args }) {
            if (!args?.after) return incoming;
            return { ...incoming, edges: [...(existing?.edges ?? []), ...incoming.edges] };
          } } } }
      }
    })
  });
};
export default createApolloClient;
