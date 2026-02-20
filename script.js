async function displayUsers() {
    const userList = document.getElementById('user-list');
    
    // Clear previous content and show a loadign state
    userList.innerHTML = '<p>Loading users...</p>';

    try {
        //  Initate the network request
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // Check if the HTTP status is successful (200-299)
        if (!response.ok) {
            throw new Error(`HTTP error! Status: ${response.status}`);
        }

        //  Parse the response body as JSON
        const users = await response.json();

        //  Clear the loading message
        userList.innerHTML = '';

        // Iterate through the user array and build HTML strings
        users.forEach(user => {
            // Create a wrapper div for each user card
            const userCard = document.createElement('div');
            userCard.className = 'user-card';

            // Insert Name, Email, and City using Template Literals
            userCard.innerHTML = `
                <h3>${user.name}</h3>
                <p><strong>Email:</strong> ${user.email}</p>
                <p><strong>City:</strong> ${user.address.city}</p>
            `;

            // Append the card to our main container
            userList.appendChild(userCard);
        });

    } catch (error) {
        //  Error Handling: Catches network issues or parsing failures
        console.error('Fetch error:', error);
        userList.innerHTML = `
            <div class="error-msg">
                <p>Oops! Something went wrong while fetching data.</p>
                <small>${error.message}</small>
            </div>
        `;
    }
}

// Attach the function to the button click event
document.getElementById('fetch-btn').addEventListener('click', displayUsers);