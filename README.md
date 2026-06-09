# Todo CLI Manager

A command-line todo manager with JSON persistence, search, and statistics.

## Setup

1. Install dependencies:
   ```
   npm install
   ```

2. Build the project:
   ```
   npm run build
   ```

3. Run the CLI:
   ```
   npm start -- <command> [options]
   ```

   For development, you can use:
   ```
   npm run dev -- <command> [options]
   ```

## Features

- Add Item
- List Items
- Complete Item
- Delete Item
- Edit Item
- Filter Items
- Search Items
- Sort Items
- JSON Persistence
- Statistics

## Project Structure

- `src/models/` - Data models
- `src/services/` - Business logic services
- `src/cli/` - CLI interface
- `src/utils/` - Utility functions (logging, error handling)
