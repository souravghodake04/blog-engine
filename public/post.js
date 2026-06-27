const API_URL = "http://localhost:3000/api/posts";

async function loadPost() {
  const params = new URLSearchParams(window.location.search);

  const slug = params.get("slug");

  if (!slug) {
    document.body.innerHTML = "<h1>Slug Missing</h1>";
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${slug}`);

    const post = await response.json();

    document.getElementById("title").textContent = post.title;

    document.getElementById("image").src = post.image;

    document.getElementById("description").textContent = post.description;
  } catch (error) {
    console.error(error);

    document.body.innerHTML = "<h1>Failed To Load Post</h1>";
  }
}

loadPost();
