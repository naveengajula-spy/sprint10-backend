# Sprint 10 / 11 Backend

Node.js, Express, MongoDB Atlas and Mongoose REST API. In Sprint 11 it is connected to the Cine-Stream React app, with image upload through Multer and Cloudinary.

## Run

1. Copy `.env.example` to `.env` and fill in your values
2. `npm install`
3. `npm start`

## Routes

- `GET /api/posts`, `GET /api/posts/recent`, `GET /api/posts/:id`
- `POST /api/posts` (form data: `title`, `content`, optional `thumbnail` image)
- `PUT /api/posts/:id`, `DELETE /api/posts/:id`
- `GET /api/users`, `POST /api/users`
