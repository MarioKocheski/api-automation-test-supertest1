# API Testing Framework with Jest & Supertest

This project demonstrates a professional approach to automated API testing, covering the full CRUD (Create, Read, Update, Delete) lifecycle using Node.js, Jest, and Supertest.
Also, testing done for getting crypto prices and data retrieval using environment variables (.env) to safely handle API keys.

**Tech Used**
*Language:* JavaScript (Node.js)
*Testing Framework:* Jest
*API Testing Tool:* Supertest
*Target API:* [JSONPlaceholder](https://jsonplaceholder.typicode.com/) 
[Coingecko](https://api.coingecko.com/api/v3/) - Demo

**📂 Project Structure**
Testing/
├── tests/
│   ├── jsonplaceholder/    # Tests for the basic API
│   │   └── crud.test.js
│   └── coingecko/          # Tests done with authorization key for Crypto values
│       ├── coingecko.test.js
├── .env                    # Private API key (ignored)
└── package.json