import { GET_NEWS_AUTHOR } from '../actions/newsAuthor';

const initialState = {
  profiles: {},
  loading: {},
  errors: {},
};

const newsAuthor = (state = initialState, action = {}) => {
  const username = action.username;

  switch (action.type) {
    case `${GET_NEWS_AUTHOR}_PENDING`:
      return {
        ...state,
        loading: {
          ...state.loading,
          [username]: true,
        },
      };

    case `${GET_NEWS_AUTHOR}_SUCCESS`:
      return {
        ...state,
        profiles: {
          ...state.profiles,
          [username]: action.result,
        },
        loading: {
          ...state.loading,
          [username]: false,
        },
      };

    case `${GET_NEWS_AUTHOR}_FAIL`:
      return {
        ...state,
        loading: {
          ...state.loading,
          [username]: false,
        },
        errors: {
          ...state.errors,
          [username]: action.error,
        },
      };

    default:
      return state;
  }
};

export default newsAuthor;
