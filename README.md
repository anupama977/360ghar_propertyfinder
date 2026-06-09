# 360 Ghar AI Property Search



An AI-powered property discovery prototype built as part of the 360 Ghar Software Developer Intern Assignment.



The application allows users to search for properties using natural language queries such as:



 "2BHK in Sector 50 Gurgaon under 80 lakhs, near a school with good sunlight"



## LLM Prompt Design and Model Selection

For query parsing, I structured the prompt to act as a real-estate query parser and return only valid JSON with predefined fields such as BHK, budget, sector, amenities, sunlight preference, and minimum area. This ensured that the output could be directly used for filtering properties without additional processing.

Initially, I experimented with free-form responses and less restrictive prompts. However, the model often returned explanations alongside the extracted filters, making parsing unreliable and inconsistent. Restricting the output to a fixed JSON schema significantly improved accuracy and robustness.

I selected `meta-llama/llama-3-8b-instruct:free` through OpenRouter because it provides strong instruction-following capabilities, reliable structured JSON generation, fast response times, and free access. These characteristics made it suitable for both query parsing and generating personalized property summaries.




## Features



### Natural Language Property Search



* Accepts conversational property search queries.

* Uses OpenRouter to convert user intent into structured filters.

* Filters properties based on budget, location, BHK type, amenities, and preferences.



### AI-Powered Match Analysis



* Generates personalized property explanations.

* Explains why a property is a good fit for the user's search requirements.



### Property Comparison

* Compare selected properties side-by-side.

* Highlights differences in price, area, amenities, and other key attributes.

### Modern Responsive UI



* Clean and user-friendly interface.

* Interactive property cards and modal views.

* Contains voice based search as well.



## Tech Stack

* React

* Vite

* JavaScript (ES6+)

* OpenRouter API

* CSS

## OpenRouter Model Choice

Model Used : 

meta-llama/llama-3-8b-instruct:free

## Project Architecture

The application follows a simple frontend-only architecture.

### Flow



1. User enters a natural language property query.

2. Query is sent to OpenRouter.

3. The LLM extracts structured filters such as:



&#x20;  \* BHK

&#x20;  \* Budget

&#x20;  \* Sector

&#x20;  \* Amenities

&#x20;  \* Preferences

4. Properties are filtered from a mock JSON dataset.

5. Matching properties are displayed as cards.

6. When a property is opened, a second OpenRouter request generates a personalized AI summary.

\### Folder Structure

src/

│

├── components/

│   ├── SearchBar.jsx

│   ├── PropertyCard.jsx

│   ├── PropertyGrid.jsx

│   ├── SummaryModal.jsx

│

├── data/

│   └── properties.js

│

├── services/

│   └── openrouter.

js

│

├── utils/

│   ├── parseFilters.js

│   └── filterProperties.js

│

├── styles/

│   └── app.css

│

├── App.jsx

└── main.jsx



