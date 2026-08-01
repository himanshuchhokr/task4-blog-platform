function escapeHtml(str = '') {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

async function loadPosts(search = '') {
  const container = document.getElementById('posts-container');
  container.innerHTML = '<p class="empty-state">Loading posts...</p>';

  try {
    const query = search ? `?search=${encodeURIComponent(search)}` : '';
    const data = await apiRequest(`/posts${query}`);

    if (data.posts.length === 0) {
      container.innerHTML = '<p class="empty-state">No posts found. Be the first to write one!</p>';
      return;
    }

    const user = getUser();

    container.innerHTML = data.posts
      .map((post) => {
        const isOwner = user && post.author && post.author._id === user.id;
        const excerpt =
          post.content.length > 180 ? post.content.substring(0, 180) + '...' : post.content;

        return `
          <div class="card post-item">
            <h2><a href="/post.html?id=${post._id}">${escapeHtml(post.title)}</a></h2>
            <div class="post-meta">
              By ${escapeHtml(post.author?.name || 'Unknown')} • ${formatDate(post.createdAt)} • ${post.commentCount} comment${post.commentCount === 1 ? '' : 's'}
            </div>
            <p class="post-excerpt">${escapeHtml(excerpt)}</p>
            ${post.tags && post.tags.length ? post.tags.map((t) => `<span class="tag">${escapeHtml(t)}</span>`).join('') : ''}
            <div class="post-actions" style="margin-top:0.8rem;">
              <a href="/post.html?id=${post._id}" class="btn btn-sm btn-outline">Read More</a>
              ${isOwner ? `<a href="/dashboard.html?id=${post._id}" class="btn btn-sm btn-outline">Edit</a>
              <button class="btn btn-sm btn-danger" onclick="deletePost('${post._id}')">Delete</button>` : ''}
            </div>
          </div>
        `;
      })
      .join('');
  } catch (error) {
    container.innerHTML = `<p class="empty-state">Error loading posts: ${error.message}</p>`;
  }
}

async function deletePost(id) {
  if (!confirm('Are you sure you want to delete this post? This will also delete all its comments.')) return;

  try {
    await apiRequest(`/posts/${id}`, { method: 'DELETE' });
    loadPosts();
  } catch (error) {
    alert(`Error: ${error.message}`);
  }
}

function handleSearch(event) {
  event.preventDefault();
  const searchTerm = document.getElementById('search-input').value.trim();
  loadPosts(searchTerm);
}

document.addEventListener('DOMContentLoaded', () => {
  if (document.getElementById('posts-container')) {
    loadPosts();
  }
});
