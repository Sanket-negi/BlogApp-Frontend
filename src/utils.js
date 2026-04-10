export function formatDate(value) {
  if (!value) return '';
  return new Date(value).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

export function getImageUrl(imageUrl) {
  if (!imageUrl) return "/fallback.png"; // fallback image

  return imageUrl;
}
