# Dtat Fether

User Directory App
This project fetches user data from an API and displays it on the page. It serves as a practical example of several core web development concepts.

Core Concepts Demonstrated
Asynchronous JavaScript (Async/Await): The app uses async functions and the await keyword to handle network requests without freezing the user interface. This ensures the page remains responsive while fetching data.

Fetch API: The project uses the modern fetch() method to make a request to a remote server to get the user data.

DOM Manipulation: After fetching the data, JavaScript is used to dynamically create HTML elements (the user cards) and add them to the webpage.

Error Handling: A try...catch block is used to gracefully manage potential issues, such as a failed network request, and display a helpful error message to the user.

Event Handling: An addEventListener is attached to the "Reload Users" button to listen for a click event and re-run the data fetching process.