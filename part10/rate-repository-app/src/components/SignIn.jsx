import { useNavigate } from 'react-router-native';
import useSignIn from '../hooks/useSignIn';
import SignInFormContainer from './SignInForm';
const SignIn = () => {
  const [signIn] = useSignIn();
  const navigate = useNavigate();
  const onSubmit = async (values) => { try { await signIn(values); navigate('/'); } catch (e) { console.log(e); } };
  return <SignInFormContainer onSubmit={onSubmit} />;
};
export default SignIn;
