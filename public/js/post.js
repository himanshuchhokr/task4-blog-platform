function getPostIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return params.get('id');
}

async function loadPost() {
  const postId = getPostIdFromUrl();
  const container = document.getElementById('post-container');

  if (!postId) {
    container.innerHTML = '<p class="empty-state">Post not found.</p>';
    return;
  }

  try {
    const data = await apiRequest(`/posts/${postId}`);
    const post = data.post;
    const user = getUser();
    const isOwner = user && post.author && post.author._id === user.id;

    container.innerHTML = `
      <h1 class="page-title">${escapeHtml(post.title)}</h1>
      <div class="post-meta">
        By ${escapeHtml(post.author?.name || 'Unknown')} • ${formatDate(post.createdAt)}
      </div>
      ${post.tags && post.tags.length ? post.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('') : ''}
      <div class="post-content">${escapeHtml(post.content)}</div>
      ${isOwner ? `
        <div class="post-actions">
          <a href="/dashboard.html?id=${post._id}" class="btn btn-sm btn-outline">Edit</a>
          <button class="btn btn-sm btn-danger" onclick="deletePostAndRedirect('${post._id}')">Delete</button>
        </div>` : ''}
    `;

    loadComments(postId);
  } catch (error) {
    container.innerHTML = `<p class="empty-state">Error loading post: ${error.message}</p>`;
  }
}

async function deletePostAndRedirect(id) {
  if (!confirm('Are you sure you want to delete this post?')) return;
  try {
    await apiRequest(`/posts/${id}`, { method: 'DELETE' });
    window.location.href = '/index.html';
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

async function loadComments(postId) {
  const container = document.getElementById('comments-container');
  container.innerHTML = '<p class="empty-state">Loading comments...</p>';

  try {
    const data = await apiRequest(`/posts/${postId}/comments`);
    const user = getUser();

    if (data.comments.length === 0) {
      container.innerHTML = '<p class="empty-state">No comments yet. Start the conversation!</p>';
      return;
    }

    container.innerHTML = data.comments
      .map((comment) => {
        const isOwner = user && comment.author && comment.author._id === user.id;
        return `
          <div class="comment-item">
            <div class="comment-meta">
              ${escapeHtml(comment.author?.name || 'Unknown')} • ${formatDate(comment.createdAt)}
              ${isOwner ? `<button class="btn btn-sm btn-danger" style="margin-left:0.6rem;" onclick="deleteComment('${postId}','${comment._id}')">Delete</button>` : ''}
            </div>
            <p>${escapeHtml(comment.text)}</p>
          </div>
        `;
      })
      .join('');
  } catch (error) {
    container.innerHTML = `<p class="empty-state">Error loading comments: ${error.message}</p>`;
  }
}

async function handleAddComment(event) {
  event.preventDefault();
  const postId = getPostIdFromUrl();
  const textInput = document.getElementById('comment-text');
  const text = textInput.value.trim();

  if (!text) return;

  try {
    await apiRequest(`/posts/${postId}/comments`, {
      method: 'POST',
      body: JSON.stringify({ text })
    });
    textInput.value = '';
    loadComments(postId);
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

async function deleteComment(postId, commentId) {
  if (!confirm('Delete this comment?')) return;
  try {
    await apiRequest(`/posts/${postId}/comments/${commentId}`, { method: 'DELETE' });
    loadComments(postId);
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('post-container')) {
    loadPost();

    const commentForm = document.getElementById('comment-form');
    if (!isLoggedIn() && commentForm) {
      commentForm.innerHTML = '<p class="empty-state"><a href="/login.html">Login</a> to leave a comment.</p>';
    }
  }
});
