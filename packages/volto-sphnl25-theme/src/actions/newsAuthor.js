export const GET_NEWS_AUTHOR = 'GET_NEWS_AUTHOR';

export const getNewsAuthor = (username) => ({
  type: GET_NEWS_AUTHOR,
  username,
  request: {
    op: 'get',
    path: `/@users/${encodeURIComponent(username)}`,
  },
});
