import { StyleSheet, View } from 'react-native';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useNavigate } from 'react-router-native';
import TextInput from './TextInput';
import Button from './Button';
import useCreateReview from '../hooks/useCreateReview';
const styles = StyleSheet.create({ container: { backgroundColor: '#fff', padding: 16 } });
const schema = yup.object().shape({
  ownerName: yup.string().required('Repository owner name is required'),
  repositoryName: yup.string().required('Repository name is required'),
  rating: yup.number().typeError('Rating must be a number').min(0, 'Rating must be at least 0').max(100, 'Rating must be at most 100').required('Rating is required'),
  text: yup.string()
});
const CreateReview = () => {
  const [createReview] = useCreateReview();
  const navigate = useNavigate();
  const onSubmit = async (values) => {
    try {
      const data = await createReview({ ...values, rating: Number(values.rating) });
      navigate(`/${data.createReview.repositoryId}`);
    } catch (e) { console.log(e); }
  };
  return (
    <Formik initialValues={{ ownerName: '', repositoryName: '', rating: '', text: '' }} validationSchema={schema} onSubmit={onSubmit}>
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched }) => (
        <View style={styles.container}>
          <TextInput placeholder="Repository owner name" value={values.ownerName} onChangeText={handleChange('ownerName')} onBlur={handleBlur('ownerName')} error={touched.ownerName && errors.ownerName} autoCapitalize="none" />
          <TextInput placeholder="Repository name" value={values.repositoryName} onChangeText={handleChange('repositoryName')} onBlur={handleBlur('repositoryName')} error={touched.repositoryName && errors.repositoryName} autoCapitalize="none" />
          <TextInput placeholder="Rating between 0 and 100" value={values.rating} onChangeText={handleChange('rating')} onBlur={handleBlur('rating')} error={touched.rating && errors.rating} keyboardType="numeric" />
          <TextInput placeholder="Review" value={values.text} onChangeText={handleChange('text')} onBlur={handleBlur('text')} error={touched.text && errors.text} multiline />
          <Button onPress={handleSubmit}>Create a review</Button>
        </View>)}
    </Formik>);
};
export default CreateReview;
