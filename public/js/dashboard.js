function getEditIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

async function loadPostForEdit(postId) {
  try {
    const data = await apiRequest(`/posts/${postId}`);
    const post = data.post;
    const user = getUser();

    if (!user || post.author._id !== user.id) {
      alert('You are not authorized to edit this post.');
      window.location.href = '/index.html';
      return;
    }

    document.getElementById('form-title-heading').textContent = 'Edit Post';
    document.getElementById('title').value = post.title;
    document.getElementById('content').value = post.content;
    document.getElementById('tags').value = post.tags ? post.tags.join(', ') : '';
    document.getElementById('submit-btn').textContent = 'Update Post';
  } catch (error) {
    showAlert('alert-box', `Error loading post: ${error.message}`);
  }
}

async function handlePostSubmit(event) {
  event.preventDefault();

  const title = document.getElementById('title').value.trim();
  const content = document.getElementById('content').value.trim();
  const tags = document.getElementById('tags').value.trim();
  const editId = getEditIdFromUrl();

  if (!title || !content) {
    showAlert('alert-box', 'Please fill in both title and content');
    return;
  }

  try {
    if (editId) {
      await apiRequest(`/posts/${editId}`, {
        method: 'PUT',
        body: JSON.stringify({ title, content, tags })
      });
      window.location.href = `/post.html?id=${editId}`;
    } else {
      const data = await apiRequest('/posts', {
        method: 'POST',
        body: JSON.stringify({ title, content, tags })
      });
      window.location.href = `/post.html?id=${data.post._id}`;
    }
  } catch (error) {
    showAlert('alert-box', error.message);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (!isLoggedIn()) {
    window.location.href = '/login.html';
    return;
  }

  const editId = getEditIdFromUrl();
  if (editId) {
    loadPostForEdit(editId);
  }
});
