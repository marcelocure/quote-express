# Quote Express

A modern Express.js application built with TypeScript for managing quotes and quote items with PostgreSQL database.

## Features

- 🚀 Express.js with TypeScript
- 🔥 Hot reload with nodemon
- 📦 ES Modules support
- 🛠️ Strict TypeScript configuration
- 🏥 Health check endpoint
- 🐘 PostgreSQL database with Drizzle ORM
- 📊 Full CRUD API for quotes and quote items
- ✅ Zod validation schemas
- 🕐 Luxon date handling with timezone support
- 🐛 VS Code debugging configuration

## Getting Started

### Prerequisites

- Node.js (v18.19 or higher recommended)
- npm
- PostgreSQL (v12 or higher)

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up PostgreSQL database:
```bash
# Create database
createdb quote

# Or using psql
psql -c "CREATE DATABASE quote;"
```

3. Configure environment variables:
```bash
# Copy the example environment file
cp .env.example .env

# Edit .env with your database credentials
DATABASE_URL
```

4. Run database migrations:
```bash
npm run db:migrate
```

5. Build the project:
```bash
npm run build
```

6. Start the server:
```bash
npm start
```

### Development

For development with hot reload:
```bash
npm run dev
```

The server will start on `http://localhost:3000`

### Debugging

The project includes VS Code debug configurations:

1. **Debug Simple (Recommended)** - Debug TypeScript directly with ts-node/esm loader
2. **Debug Express App (Compiled)** - Debug the compiled JavaScript version
3. **Debug Express App (TypeScript)** - Alternative TypeScript debugging
4. **Debug with Nodemon** - Debug with hot reload using nodemon

To debug:
1. Set breakpoints in your TypeScript files (click in the gutter next to line numbers)
2. Press `F5` or go to Run and Debug panel (Ctrl+Shift+D)
3. Select "Debug Simple (Recommended)" from the dropdown
4. Click the green play button or press F5

**Recommended**: Use "Debug Simple (Recommended)" for the best debugging experience with ES modules and TypeScript.

## API Endpoints

### Quotes
- `GET /quotes` - Get all quotes
- `GET /quotes/:id` - Get quote by ID
- `POST /quotes` - Create new quote with items
- `PUT /quotes/:id` - Update quote
- `DELETE /quotes/:id` - Delete quote

### Quote Items
- `GET /quotes/:id/items` - Get all items for a specific quote

### System
- `GET /` - Welcome message and API information
- `GET /health` - Health check endpoint


## Scripts

- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start the production server
- `npm run dev` - Start development server with hot reload
- `npm run db:generate` - Generate database migrations
- `npm run db:migrate` - Apply database migrations
- `npm run db:studio` - Open Drizzle Studio (database GUI)
- `npm test` - Run tests (placeholder)

## License

ISC