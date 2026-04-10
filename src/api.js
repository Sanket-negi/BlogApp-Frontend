const BASE_URL = import.meta.env.VITE_API_BASE_URL;

function handleResponse(response) {
  if (response.ok) {
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
      return response.json();
    }
    return response.text();
  }

  return response.text().then((text) => {
    throw new Error(text || response.statusText);
  });
}

export async function login(username, password) {
  const response = await fetch(`${BASE_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username, password }),
  });

  const result = await handleResponse(response);
  if (typeof result === 'string' && result.startsWith('ey')) {
    return result;
  }

  throw new Error(result || 'Login failed');
}

export async function register(userData) {
  const response = await fetch(`${BASE_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
}

export async function getPosts(pageNumber = 0, pageSize = 10, sortBy = 'postId', token) {
  const response = await fetch(`${BASE_URL}/posts?pageNumber=${pageNumber}&pageSize=${pageSize}&sortBy=${sortBy}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(response);
}

export async function searchPosts(keywords, token) {
  const response = await fetch(`${BASE_URL}/posts/search/${encodeURIComponent(keywords)}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(response);
}

export async function getPostsByCategory(categoryId, token) {
  const response = await fetch(`${BASE_URL}/posts/category/${categoryId}/posts`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(response);
}

export async function getPostsByUser(userId, token) {
  const response = await fetch(`${BASE_URL}/posts/user/${userId}/posts`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(response);
}

export async function getPostById(postId, token) {
  const response = await fetch(`${BASE_URL}/posts/${postId}`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(response);
}

export async function getCategories(token) {
  const response = await fetch(`${BASE_URL}/categories/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(response);
}

export async function createCategory(categoryData, token) {
  const response = await fetch(`${BASE_URL}/categories/`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(categoryData),
  });
  return handleResponse(response);
}

export async function updateCategory(categoryId, categoryData, token) {
  const response = await fetch(`${BASE_URL}/categories/${categoryId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(categoryData),
  });
  return handleResponse(response);
}

export async function deleteCategory(categoryId, token) {
  const response = await fetch(`${BASE_URL}/categories/${categoryId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return handleResponse(response);
}

export async function getUsers(token) {
  const response = await fetch(`${BASE_URL}/users/`, {
    headers: { Authorization: `Bearer ${token}` },
  });
  return handleResponse(response);
}

export async function updateUser(userId, userData, token) {
  const response = await fetch(`${BASE_URL}/users/${userId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(userData),
  });
  return handleResponse(response);
}

export async function deleteUser(userId, token) {
  const response = await fetch(`${BASE_URL}/users/${userId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return handleResponse(response);
}

export async function createPost(postData, userId, categoryId, token) {
  const response = await fetch(`${BASE_URL}/posts/user/${userId}/category/${categoryId}/posts`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(postData),
  });
  return handleResponse(response);
}

export async function updatePost(postId, postData, token) {
  const response = await fetch(`${BASE_URL}/posts/${postId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(postData),
  });
  return handleResponse(response);
}

export async function deletePost(postId, token) {
  const response = await fetch(`${BASE_URL}/posts/${postId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return handleResponse(response);
}

export async function createComment(postId, commentData, token) {
  const response = await fetch(`${BASE_URL}/posts/${postId}/comments`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(commentData),
  });
  return handleResponse(response);
}

export async function deleteComment(commentId, token) {
  const response = await fetch(`${BASE_URL}/comments/${commentId}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return handleResponse(response);
}

export async function uploadPostImage(postId, file, token) {
  const formData = new FormData();
  formData.append('image', file);

  const response = await fetch(`${BASE_URL}/posts/image/upload/${postId}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return handleResponse(response);
}
