import { useMutation } from '@apollo/client';
import { CREATE_REVIEW } from '../graphql/mutations';
const useCreateReview = () => { const [mutate, result] = useMutation(CREATE_REVIEW); const createReview = async (review) => (await mutate({variables:{review}})).data; return [createReview, result]; };
export default useCreateReview;
