import { Link } from 'react-router-dom';
import { formatDate, getImageUrl } from '../utils';

function PostCard({ post }) {
  const imageUrl = getImageUrl(post.imageName);
  return (
    <article className="post-card">
      {imageUrl && <img className="post-card-image" src={imageUrl} alt={post.postTitle} />}
      <div className="post-card-body">
        <h3>{post.postTitle}</h3>
        <p className="post-excerpt">{post.postContent?.slice(0, 160)}{post.postContent?.length > 160 ? '...' : ''}</p>
        <div className="post-card-meta">
          <span>{post.category?.categoryTitle || 'No category'}</span>
          <span>{post.user?.username || 'Unknown author'}</span>
          <span>{formatDate(post.addeddate)}</span>
        </div>
        <Link className="button small" to={`/posts/${post.postId}`}>
          View details
        </Link>
      </div>
    </article>
  );
}

export default PostCard;
