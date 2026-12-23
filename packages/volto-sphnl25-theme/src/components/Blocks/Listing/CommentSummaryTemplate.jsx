import PropTypes from 'prop-types';
import ConditionalLink from '@plone/volto/components/manage/ConditionalLink/ConditionalLink';
import { flattenToAppURL } from '@plone/volto/helpers/Url/Url';
import { injectLazyLibs } from '@plone/volto/helpers/Loadable/Loadable';

const CommentSummaryTemplate = ({ items, isEditMode, moment }) => (
  <div className="comment-summary-listing">
    {items.map((item) => (
      <div className="comment-summary-item" key={item['@id']}>
        <div className="comment-summary-title">
          <ConditionalLink
            to={`${flattenToAppURL(item['@id'].split('/++conversation++')[0])}#${item.id}`}
            condition={!isEditMode}
          >
            {item.in_response_to || item.title || item.id}
          </ConditionalLink>
        </div>

        {(item.author_name || item.created) && (
          <div className="comment-summary-author">
            {item.author_name && <>by: {item.author_name}</>}
            {item.author_name && item.created && ' · '}
            {item.created && moment.default(item.created).fromNow()}
          </div>
        )}

        {item.description && (
          <div className="comment-summary-text">{item.description}</div>
        )}
      </div>
    ))}
  </div>
);

CommentSummaryTemplate.propTypes = {
  items: PropTypes.arrayOf(PropTypes.any).isRequired,
  isEditMode: PropTypes.bool,
};

export default injectLazyLibs(['moment'])(CommentSummaryTemplate);
