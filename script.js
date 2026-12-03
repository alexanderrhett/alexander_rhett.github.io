async function findUser() {
    const username = document.getElementById('username').value;
    const result = document.getElementById('result');

    if (!username) {
        result.innerHTML = "<p>Please enter a username.</p>";
        return;
    }

    try {
        const response = await fetch(
            `https://api.github.com/users/${username}`
        );

        if (!response.ok) {
            throw new Error("User not found");
        }

        const data = await response.json();

        result.innerHTML = `
            <div class="user-card">
                <img src="${data.avatar_url}" alt="${data.login}">
                <h2>${data.name || data.login}</h2>
                <p>${data.bio || 'No bio available'}</p>
                <p>Followers: ${data.followers}</p>
                <a href="${data.html_url}" target="_blank">
                    View Profile
                </a>
            </div>
        `;
    } catch (error) {
        result.innerHTML = "<p>User not found.</p>";
    }
}
