# MLB Live Scores Dashboard with Sportmicro API

Open-source MLB live scores dashboard powered by the [Sportmicro](https://sportmicro.com) API. Explore Baseball MLB data through a practical developer-focused example.

## Overview
Build a clean, production-style MLB live scores dashboard that demonstrates how developers can use the Sportmicro sports data in real applications.

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Live event updates
- Event status and scores

## Prerequisites
- Node.js >= 14
- npm >= 6
- A Sportmicro API key

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<publisher>/sportmicro-mlb-live-scores-dashboard.git
   cd sportmicro-mlb-live-scores-dashboard
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file from the example:
   ```bash
   cp .env.example .env
   ```
4. Add your Sportmicro API key to the `.env` file:
   ```plaintext
   SPORTMICRO_API_KEY=your_api_key_here
   ```

## Running the Application
To start the development server, use:
```bash
npm run dev
```

## Building the Application
To create a production build, run:
```bash
npm run build
```

## Testing
To run tests, execute:
```bash
npm test
``` 

## Project Structure
```plaintext
- src/
  - components/
  - pages/
  - services/
  - styles/
- .env.example
- README.md
- next.config.js
- package.json
- LICENSE
```  

## License
This project is licensed under the MIT License.

## Getting Started with Sportmicro API
Get your Sportmicro API key at [Sportmicro](https://sportmicro.com).

### More Information
Visit the [Sportmicro API documentation](https://docs.sportmicro.com/) for more details.