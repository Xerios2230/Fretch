const button = document.getElementById("searchBtn");
const result = document.getElementById("result");

button.addEventListener("click", getUser);

function getUser() {
  const username = document.getElementById("username").value.trim();

  if (!username) {
    result.innerHTML = "<p class='error'>Enter username</p>";
    return;
  }

  fetch(`https://api.github.com/users/${username}`)
    .then(response => {
      if (!response.ok) {
        throw new Error("User not found");
      }
      return response.json();
    })
    .then(data => {
      result.innerHTML = `
        <div class="profile">
          <img src="${data.avatar_url}" alt="Avatar">
          <div class="info">
            <p><strong>Name:</strong> ${data.name || "No name"}</p>
            <p><strong>Login:</strong> ${data.login}</p>
            <p><strong>GitHub:</strong>
              <a href="${data.html_url}" target="_blank">
                ${data.html_url}
              </a>
            </p>
            <p><strong>Blog:</strong>
              ${data.blog
                ? `<a href="${data.blog}" target="_blank">${data.blog}</a>`
                : "No blog"}
            </p>
            <p><strong>City:</strong> ${data.location || "Unknown"}</p>
            <p><strong>Email:</strong> ${data.email || "No email"}</p>
            <p><strong>Followers:</strong> ${data.followers}</p>
            <p><strong>Following:</strong> ${data.following}</p>
          </div>
        </div>
      `;
    })
    .catch(error => {
      result.innerHTML = `<p class="error">${error.message}</p>`;
    });
}
