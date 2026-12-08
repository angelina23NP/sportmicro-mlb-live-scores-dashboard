# How to Build a MLB Live Scores Dashboard with Sportmicro

In this article, I'll walk you through the process of building a MLB Live Scores Dashboard using Next.js, React, TypeScript, and the Sportmicro API. We'll create a dynamic application that displays live scores and event statuses in real time.

## Prerequisites
Before we begin, make sure you have the following tools installed:
- Node.js (version 14 or above)
- npm (package manager)
- A Sportmicro API key

## Setting Up the Project
1. **Creating the Project**
   - Start by creating a Next.js project:
   ```bash
   npx create-next-app sportmicro-mlb-live-scores-dashboard --typescript
   cd sportmicro-mlb-live-scores-dashboard
   ```

2. **Installing Dependencies**
   - Next, install the necessary dependencies for Tailwind CSS:
   ```bash
   npm install tailwindcss postcss autoprefixer
   ```

3. **Configuring Tailwind CSS**
   - Create a `tailwind.config.js` file and add the content paths:
   ```javascript
   module.exports = {
     content: ["./src/**/*.{js,ts,jsx,tsx}"],
     theme: {
       extend: {},
     },
     plugins: [],
   };
   ```

4. **Creating API Service**
   - In the `src/services` directory, create a `sportmicro.ts` file to define API calls:
   ```typescript
   const API_BASE_URL = 'https://baseball.sportmicro.com';
   export const fetchLiveScores = async () => {
       const response = await fetch(`${API_BASE_URL}/matches-live`, {
           headers: {
               'Authorization': `Bearer ${process.env.SPORTMICRO_API_KEY}`
           }
       });
       // Handle response
   };
   ```

## Building the Dashboard
- Create a simple React component to display the fetched data. Use the `fetchLiveScores` method to get live scores and render them appropriately in your components. Make sure to handle loading states, error messages, and empty states gracefully.

## Testing the Application
- Write tests to ensure that our API services are functioning correctly. Use Jest to create unit tests for the `fetchLiveScores` function:
   ```typescript
   it('fetches live scores successfully', async () => {
       const scores = await fetchLiveScores();
       expect(scores).toBeDefined();
   });
   ```

## Running Your Application
- To start the development server, run:
   ```bash
   npm run dev
   ```
- For a production build, use:
   ```bash
   npm run build
   ```

## Conclusion
This project provides a strong foundation for working with real-time sports data using the Sportmicro API. You can enhance this project by adding features such as filtering, pagination, and improved styling.