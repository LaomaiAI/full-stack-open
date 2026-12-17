import { StyleSheet, View } from 'react-native';
import { Route, Routes, Navigate } from 'react-router-native';
import { StatusBar } from 'expo-status-bar';
import theme from './theme';
import AppBar from './components/AppBar';
import RepositoryList from './components/RepositoryList';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import CreateReview from './components/CreateReview';
import SingleRepository from './components/SingleRepository';
import MyReviews from './components/MyReviews';
const styles = StyleSheet.create({ container: { flexGrow: 1, flexShrink: 1, backgroundColor: theme.colors.background } });
const Main = () => (
  <View style={styles.container}>
    <StatusBar style="light" />
    <AppBar />
    <Routes>
      <Route path="/" element={<RepositoryList />} />
      <Route path="/signin" element={<SignIn />} />
      <Route path="/signup" element={<SignUp />} />
      <Route path="/review" element={<CreateReview />} />
      <Route path="/my-reviews" element={<MyReviews />} />
      <Route path="/:id" element={<SingleRepository />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  </View>);
export default Main;
