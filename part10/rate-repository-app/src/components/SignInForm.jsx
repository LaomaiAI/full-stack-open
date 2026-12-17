import { StyleSheet, View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import TextInput from './TextInput';
import Button from './Button';
import Text from './Text';
const styles = StyleSheet.create({ container: { backgroundColor: '#fff', padding: 16 } });
export const signInSchema = yup.object().shape({
  username: yup.string().required('Username is required'),
  password: yup.string().required('Password is required')
});
export const SignInFormContainer = ({ onSubmit }) => (
  <Formik initialValues={{ username: '', password: '' }} validationSchema={signInSchema} onSubmit={onSubmit}>
    {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
      <View style={styles.container}>
        <TextInput placeholder="Username" value={values.username} onChangeText={handleChange('username')}
          onBlur={handleBlur('username')} error={touched.username && errors.username} testID="usernameField" autoCapitalize="none" />
        <TextInput placeholder="Password" value={values.password} onChangeText={handleChange('password')}
          onBlur={handleBlur('password')} error={touched.password && errors.password} testID="passwordField" secureTextEntry />
        <Button onPress={handleSubmit} testID="submitButton">Sign in</Button>
        {errors.form ? <Text color="error">{errors.form}</Text> : null}
      </View>)}
  </Formik>);
export default SignInFormContainer;
