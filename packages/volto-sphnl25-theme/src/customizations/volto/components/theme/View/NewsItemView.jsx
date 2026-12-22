import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getNewsAuthor } from '../../../../../actions/newsAuthor';
import RenderBlocks from '@plone/volto/components/theme/View/RenderBlocks';
import config from '@plone/volto/registry';
import { Container as SemanticContainer } from 'semantic-ui-react';

const formatArticleDate = (value) => {
  if (!value) return null;

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;

  const day = String(date.getUTCDate()).padStart(2, '0');
  const month = [
    'JAN',
    'FEB',
    'MAR',
    'APR',
    'MAY',
    'JUN',
    'JUL',
    'AUG',
    'SEP',
    'OCT',
    'NOV',
    'DEC',
  ][date.getUTCMonth()];

  return `${day}-${month}-${date.getUTCFullYear()}`;
};

const NewsItemView = ({ content }) => {
  const Container =
    config.getComponent({ name: 'Container' }).component || SemanticContainer;

  const dispatch = useDispatch();
  const creator = content?.creators?.[0];

  const authorProfile = useSelector(
    (state) => state.newsAuthor?.profiles?.[creator],
  );

  const author =
    authorProfile?.fullname || authorProfile?.username || creator || '';

  const articleDate = formatArticleDate(content?.effective || content?.created);

  useEffect(() => {
    if (creator && !authorProfile) {
      dispatch(getNewsAuthor(creator));
    }
  }, [creator, authorProfile, dispatch]);

  const blocks = content?.blocks || {};
  const items = content?.blocks_layout?.items || [];

  const titleBlockId = items.find((id) => blocks[id]?.['@type'] === 'title');

  const bodyContent = titleBlockId
    ? {
        ...content,
        blocks_layout: {
          ...content.blocks_layout,
          items: items.filter((id) => id !== titleBlockId),
        },
      }
    : content;

  return (
    <Container id="page-document" className="view-wrapper newsitem-view">
      <div className="newsitem-heading">
        <h1 className="documentFirstHeading">{content?.title}</h1>

        <div className="newsitem-metadata">
          {articleDate && <div>article date: {articleDate}</div>}
          {author && <div>author: {author}</div>}
        </div>
      </div>

      <RenderBlocks content={bodyContent} />
    </Container>
  );
};

export default NewsItemView;
