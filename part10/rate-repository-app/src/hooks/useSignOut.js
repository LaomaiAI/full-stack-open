import { useApolloClient } from '@apollo/client';
import { useContext } from 'react';
import AuthStorageContext from '../contexts/AuthStorageContext';
const useSignOut = () => {
  const authStorage = useContext(AuthStorageContext);
  const apolloClient = useApolloClient();
  return async () => { await authStorage.removeAccessToken(); await apolloClient.resetStore(); };
};
export default useSignOut;
