import { StyleSheet, View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import TextInput from './TextInput';
import Button from './Button';
import useCreateUser from '../hooks/useCreateUser';
import useSignIn from '../hooks/useSignIn';
const styles = StyleSheet.create({ container: { backgroundColor: '#fff', padding: 16 } });
const schema = yup.object().shape({
  username: yup.string().min(5, 'Username must be at least 5 characters').max(30).required('Username is required'),
  password: yup.string().min(5, 'Password must be at least 5 characters').max(50).required('Password is required'),
  passwordConfirmation: yup.string().oneOf([yup.ref('password')], 'Passwords must match').required('Password confirmation is required')
});
const SignUp = () => {
  const [createUser] = useCreateUser();
  const [signIn] = useSignIn();
  const navigate = useNavigate();
  const onSubmit = async ({ username, password }) => {
    try { await createUser({ username, password }); await signIn({ username, password }); navigate('/'); }
    catch (e) { console.log(e); }
  };
  return (
    <Formik initialValues={{ username: '', password: '', passwordConfirmation: '' }} validationSchema={schema} onSubmit={onSubmit}>
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
        <View style={styles.container}>
          <TextInput placeholder="Username" value={values.username} onChangeText={handleChange('username')} onBlur={handleBlur('username')} error={touched.username && errors.username} autoCapitalize="none" />
          <TextInput placeholder="Password" value={values.password} onChangeText={handleChange('password')} onBlur={handleBlur('password')} error={touched.password && errors.password} secureTextEntry />
          <TextInput placeholder="Password confirmation" value={values.passwordConfirmation} onChangeText={handleChange('passwordConfirmation')} onBlur={handleBlur('passwordConfirmation')} error={touched.passwordConfirmation && errors.passwordConfirmation} secureTextEntry />
          <Button onPress={handleSubmit}>Sign up</Button>
        </View>)}
    </Formik>);
};
export default SignUp;
