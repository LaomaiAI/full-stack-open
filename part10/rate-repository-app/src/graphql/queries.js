import { gql } from '@apollo/client';
import { REPOSITORY_DETAILS, REVIEW_DETAILS } from './fragments';
export const GET_REPOSITORIES = gql`
  query Repositories($orderBy: AllRepositoriesOrderBy, $orderDirection: OrderDirection, $searchKeyword: String, $first: Int, $after: String) {
    repositories(orderBy: $orderBy, orderDirection: $orderDirection, searchKeyword: $searchKeyword, first: $first, after: $after) {
      edges { cursor node { ...RepositoryDetails } }
      pageInfo { endCursor startCursor hasNextPage }
      totalCount
    }
  } ${REPOSITORY_DETAILS}`;
export const GET_REPOSITORY = gql`
  query Repository($id: ID!, $first: Int, $after: String) {
    repository(id: $id) {
      ...RepositoryDetails
      reviews(first: $first, after: $after) {
        edges { cursor node { ...ReviewDetails } }
        pageInfo { endCursor startCursor hasNextPage }
        totalCount
      }
    }
  } ${REPOSITORY_DETAILS} ${REVIEW_DETAILS}`;
export const GET_CURRENT_USER = gql`
  query CurrentUser($includeReviews: Boolean = false) {
    me { id username reviews @include(if: $includeReviews) {
      edges { cursor node { ...ReviewDetails } }
      pageInfo { endCursor startCursor hasNextPage }
      totalCount
    } }
  } ${REVIEW_DETAILS}`;
