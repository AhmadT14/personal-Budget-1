# Personal Budget API Practice

This is a simple Node.js and Express API project for practicing **personal budget management** using the "envelope budgeting" method. This project is part of my **backend learning journey** and covers CRUD operations, transactions, and fund transfers between budget envelopes.

## Features

* **Add a new envelope**: Create a budget envelope with a title and initial budget.
* **View all envelopes**: Retrieve a list of all envelopes.
* **View a specific envelope**: Retrieve details of a single envelope by ID.
* **Update an envelope**: Deduct a value from a specific envelope’s budget.
* **Delete an envelope**: Remove an envelope by ID.
* **Transfer between envelopes**: Transfer funds from one envelope to another.
* **Add a transaction**: Record a payment associated with a specific envelope, automatically updating the envelope’s budget.
* **View all transactions**: Retrieve all recorded transactions.
* **View a specific transaction**: Retrieve details of a single transaction by recipient ID.
* **Update a transaction**: Modify a transaction amount and automatically adjust the related envelope’s budget.
* **Delete a transaction**: Remove a transaction and restore the envelope’s budget accordingly.

## Endpoints

### Envelope Endpoints

| Method | Endpoint                        | Description                                                                    |
| ------ | ------------------------------- | ------------------------------------------------------------------------------ |
| GET    | `/`                             | Basic route to check if server is running                                      |
| POST   | `/envelopes`                    | Create a new envelope                                                          |
| GET    | `/envelopes`                    | Retrieve all envelopes                                                         |
| GET    | `/envelopes/:id`                | Retrieve a specific envelope by ID                                             |
| PUT    | `/envelopes/:id/:value`         | Deduct a value from a specific envelope                                        |
| DELETE | `/envelopes/:id`                | Delete an envelope by ID                                                       |
| POST   | `/envelopes/transfer/:from/:to` | Transfer funds between envelopes (amount passed in `x-transfer-amount` header) |

### Transaction Endpoints

| Method | Endpoint                                           | Description                                                                   |
| ------ | -------------------------------------------------- | ----------------------------------------------------------------------------- |
| POST   | `/transactions`                                    | Add a new transaction for an envelope (updates envelope budget automatically) |
| GET    | `/transactions`                                    | Retrieve all transactions                                                     |
| GET    | `/transactions/:payment_recipient`                 | Retrieve a specific transaction by `payment_recipient` ID                     |
| PUT    | `/transactions/:payment_recipient/:payment_amount` | Update a transaction amount and adjust envelope budget                        |
| DELETE | `/transactions/:payment_recipient`                 | Delete a transaction and restore the envelope’s budget                        |

## Technologies

* **Node.js**
* **Express.js**
* **PostgreSQL** (or in-memory for testing)
* **JSON** for data storage (in-memory for envelopes)
