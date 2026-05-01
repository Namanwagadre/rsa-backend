# Roadside Assistance (RSA) Platform - Backend ⚙️🔌

Welcome to the backend repository of the **Roadside Assistance (RSA) Platform**. This RESTful API handles authentication, user/mechanic roles, and emergency request management for the RSA frontend.

🔗 **Base API URL:** `https://rsa-backend-ze8f.onrender.com`

*(Note: The frontend repository for this project can be found [Here](https://github.com/Namanwagadre/rsa-frontend))*

## 🌟 Key Features
* **Secure Authentication:** JWT-based authentication for secure login and registration.
* **Role Management:** Differentiates between 'Customer/Driver' and 'Mechanic' access levels.
* **RESTful Endpoints:** Clean API architecture to handle incoming distress signals and mechanic assignments.
* **Cloud Deployment:** Hosted securely on Render with CORS configured for the Vercel frontend.

## 💻 Tech Stack
* **Environment:** Node.js
* **Framework:** Express.js
* **Database:** MongoDB
* **Authentication:** JSON Web Tokens (JWT) & bcrypt
* **Deployment:** Render

## 🚀 Run Locally
To run this server on your local machine:
1. Clone the repository: `git clone https://github.com/Namanwagadre/rsa-backend.git`
2. Install dependencies: `npm install`
3. Create a `.env` file and add your MongoDB URI and JWT Secret.
4. Start the server: `npm start` or `npm run dev`

---
*Developed by **Naman Wagadre***v
