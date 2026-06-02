# Weather-app

**COMPANY**: CODTECH IT SOLUTIONS

**NAME**: Varde Krish Hemantkumar

**INTERN ID**: CTIS9836

**DOMAIN**: Mern Stack Web Development

**BATCH DURATION**:05 May 2026 - 02 June 2026

**MENTOR NAME** : NEELA SANTHOSH KUMAR

# DESCRIPTION OF TASK PERFORMED : 
As a task of CODTECH internship, I built a Real-time chatting application .To develop a one-on-one real-time chat application, I utilized modern web technologies to ensure seamless communication between users. The primary technology for real-time functionality is **Socket.IO**, a JavaScript library built on WebSocket that allows for event-driven, bidirectional communication between the server and the client. On the backend, I employed **Node.js** for its non-blocking I/O and event-driven architecture, making it ideal for real-time applications. **Express.js**, a lightweight web framework for Node.js, was used to handle routes and serve the frontend files. For the frontend, I implemented **HTML**, **CSS**, and **JavaScript** to design the user interface, ensuring responsiveness and intuitive usability. The application works by first prompting users to enter their username upon opening the interface; this username is stored temporarily on the server using **Socket.IO's connection instance**. Once registered, the user is redirected to a chat interface where they can specify the recipient's username in a dedicated input field to initiate a one-on-one conversation. The chat application checks in real-time whether the recipient is online by verifying the active connections maintained by the server. If the recipient is online, the message is sent and immediately displayed in the recipient's chat window, ensuring a seamless and real-time experience. If the recipient is offline, the sender is notified that the message cannot be delivered. To achieve this, I implemented event listeners and emitters in **Socket.IO** to handle events like `user_connected`, `message_sent`, and `user_disconnected`. The server tracks active users by maintaining an in-memory object that maps usernames to their respective socket IDs, enabling precise message routing. On the client side, messages sent by the user are appended dynamically to the chat window using **DOM manipulation**, with alternating styles for clarity. The chat room also incorporates a scrollable message window, ensuring that users can review previous messages without clutter. For styling, I utilized **CSS** to create a modern, clean interface, including a horizontal navbar with the app name prominently displayed, and a consistent card layout that maintains uniform dimensions regardless of content size. The chat interface itself includes a recipient input field, a message input box, and a send button. Error handling was implemented to address scenarios such as attempting to message a user who is not online or leaving fields empty. All routes, such as serving the static HTML file and handling socket connections, were managed through **Express.js**, ensuring a clean and organized codebase. Security was a key consideration; while the app is currently designed for demonstration purposes, features such as user authentication, encrypted communication, and database integration for message storage can be added in the future to enhance reliability and privacy. Overall, this project emphasizes the simplicity and power of **Socket.IO** and demonstrates how a small yet efficient tech stack can create a functional and user-friendly real-time chat application. 
This application excels in delivering a smooth, user-centric experience with responsive design, real-time feedback, and robust error handling. The dynamic interface ensures ease of use, while the backend reliably manages connections and messaging. Concluding, the project highlights the synergy of Socket.IO, Node.js, Express.js, and modern frontend technologies to build a scalable, efficient, and interactive one-on-one chat solution. I have named my project as **Connectify**.

# OUTPUT OF THE TASK

# CHAT-APPLICATION

**COMPANY**: CODTECH IT SOLUTIONS

**NAME**: Varde Krish Hemantkumar

**INTERN ID**: CTIS9836

**DOMAIN**: Mern Stack Web Development

**BATCH DURATION**:05 May 2026 - 02 June 2026

**MENTOR NAME** : NEELA SANTHOSH KUMAR

# DESCRIPTION OF TASK PERFORMED :

As a task of the CODTECH internship, I developed a Weather Forecast Web Application that provides users with real-time weather information and forecasts for locations around the world. The primary objective of this project was to create a simple, responsive, and user-friendly platform that allows users to quickly access accurate weather details by searching for a city.

To build this application, I utilized **React.js** for creating a dynamic and interactive user interface, along with **HTML**, **CSS**, and **JavaScript** for frontend development. The application integrates with the **Open-Meteo API**, which provides weather and forecast data without requiring API key management. **Axios** was used to handle API requests and efficiently retrieve weather information from external services.

The application works by allowing users to enter the name of a city in a search field. The entered city name is first processed using the **Open-Meteo Geocoding API**, which converts the city name into geographic coordinates (latitude and longitude). These coordinates are then used to fetch current weather conditions and forecast data from the Open-Meteo Weather API. The retrieved information is displayed in a clean and organized format for easy understanding.

The weather dashboard displays essential details such as current temperature, weather conditions, wind speed, and forecast information. The user interface was designed to be responsive, ensuring a consistent experience across desktops, tablets, and mobile devices. Loading indicators and error messages were implemented to improve usability and provide feedback during data retrieval operations.

To maintain a clean code structure, the application was organized into reusable React components, allowing for better maintainability and scalability. API requests were managed through dedicated service files, separating business logic from user interface components. This modular approach improved readability and simplified future enhancements.

Error handling was implemented to manage scenarios such as invalid city names, failed API requests, or network connectivity issues. Appropriate messages are displayed to users whenever weather data cannot be retrieved successfully.

Overall, this project demonstrates the practical use of modern frontend technologies and external APIs to build a functional, responsive, and informative weather forecasting solution. The application provides users with quick access to weather information while showcasing the integration of React.js and Open-Meteo services to create an efficient and user-friendly web application.

# OUTPUT OF THE TASK

<img width="1222" height="944" alt="{B7E79513-0110-466F-AFA1-F96BF94E5ADE}" src="https://github.com/user-attachments/assets/ce1c0bb9-96dc-4fa6-9e1c-783068c790bf" />



