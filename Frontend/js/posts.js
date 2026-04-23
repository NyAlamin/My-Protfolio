
async function loadPosts() {
  const posts = await apiRequest("/posts");
  renderPosts(posts);
}

function renderPosts(posts) {
  const container = document.getElementById("postsContainer");
  container.innerHTML = "";

  posts.forEach(post => {
    container.innerHTML += `
      <div class="col-md-4 mb-4">
        <div class="card bg-dark text-white p-3">
          <h5>${post.title}</h5>
          <p>${post.content.substring(0, 100)}...</p>
          <a href="#" class="btn btn-primary">Read More</a>
        </div>
      </div>
    `;
  });
}