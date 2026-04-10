export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getImageUrl(imageName) {
  if (!imageName) return "/fallback.png"; // local fallback

  return `https://blogapplication-backend-pf70.onrender.com/api/posts/post/image/${imageName}`;
}
