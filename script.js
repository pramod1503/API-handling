
        const userContainer = document.getElementById('user-container');
        const reloadBtn = document.getElementById('reload-btn');
        const messageContainer = document.getElementById('message-container');

        const fetchUsers = async () => {
            reloadBtn.disabled = true;
            reloadBtn.textContent = 'Loading...';
            userContainer.innerHTML = ''; 
            messageContainer.innerHTML = ''; 

            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/users');
                
                if (!response.ok) {
                    throw new Error(`HTTP error! Status: ${response.status}`);
                }
                const users = await response.json();
                
                users.forEach(user => {
                    const card = document.createElement('div');
                    card.className = 'bg-white p-6 rounded-xl shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300 ease-in-out';

                    const address = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;

                    card.innerHTML = `
                        <h2 class="text-2xl font-bold text-blue-600 mb-2">${user.name}</h2>
                        <div class="space-y-2 text-gray-700">
                            <p>
                                <span class="font-semibold">Email:</span> ${user.email}
                            </p>
                            <p>
                                <span class="font-semibold">Address:</span> ${address}
                            </p>
                        </div>
                    `;
                    
                    userContainer.appendChild(card);
                });

            } catch (error) {
                console.error('Fetch error:', error);
                displayError(`Failed to load user data. Please check your internet connection and try again.`);
            } finally {
                reloadBtn.disabled = false;
                reloadBtn.textContent = 'Reload Users';
            }
        };
    
        const displayError = (message) => {
            messageContainer.innerHTML = `
                <div class="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 rounded-md shadow-md" role="alert">
                    <p class="font-bold">Error</p>
                    <p>${message}</p>
                </div>
            `;
        };

        reloadBtn.addEventListener('click', fetchUsers);

        document.addEventListener('DOMContentLoaded', fetchUsers);
    