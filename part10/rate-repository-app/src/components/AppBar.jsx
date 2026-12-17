import { ScrollView, StyleSheet, View } from 'react-native';
import Constants from 'expo-constants';
import theme from '../theme';
import AppBarTab from './AppBarTab';
import useCurrentUser from '../hooks/useCurrentUser';
import useSignOut from '../hooks/useSignOut';
const styles = StyleSheet.create({ container: { paddingTop: Constants.statusBarHeight, backgroundColor: theme.colors.appBarBackground } });
const AppBar = () => {
  const { currentUser } = useCurrentUser();
  const signOut = useSignOut();
  return (
    <View style={styles.container}>
      <ScrollView horizontal>
        <AppBarTab to="/">Repositories</AppBarTab>
        {currentUser ? (<>
          <AppBarTab to="/review">Create a review</AppBarTab>
          <AppBarTab to="/my-reviews">My reviews</AppBarTab>
          <AppBarTab onPress={signOut}>Sign out</AppBarTab>
        </>) : (<>
          <AppBarTab to="/signin">Sign in</AppBarTab>
          <AppBarTab to="/signup">Sign up</AppBarTab>
        </>)}
      </ScrollView>
    </View>
  );
};
export default AppBar;
