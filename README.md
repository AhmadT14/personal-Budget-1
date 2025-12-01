# Personal Budget API Practice

This is a simple Node.js and Express API project for practicing personal budget management using the "envelope budgeting" method.

## Features

- **Add a new envelope**: Create a budget envelope with a title and initial budget.
- **View all envelopes**: Retrieve a list of all envelopes.
- **View a specific envelope**: Retrieve details of a single envelope by ID.
- **Update an envelope**: Deduct a value from a specific envelope’s budget.
- **Delete an envelope**: Remove an envelope by ID.
- **Transfer between envelopes**: Transfer funds from one envelope to another.

## Endpoints

| Method | Endpoint                        | Description                                                                    |
| ------ | ------------------------------- | ------------------------------------------------------------------------------ |
| GET    | `/`                             | Basic route to check if server is running                                      |
| POST   | `/envelopes`                    | Create a new envelope                                                          |
| GET    | `/envelopes`                    | Retrieve all envelopes                                                         |
| GET    | `/envelopes/:id`                | Retrieve a specific envelope by ID                                             |
| PUT    | `/envelopes/:id/:value`         | Deduct a value from a specific envelope                                        |
| DELETE | `/envelopes/:id`                | Delete an envelope by ID                                                       |
| POST   | `/envelopes/transfer/:from/:to` | Transfer funds between envelopes (amount passed in `x-transfer-amount` header) |

## Technologies

- Node.js
- Express.js
- JSON for data storage (in-memory)
