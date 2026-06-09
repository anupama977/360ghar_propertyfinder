\# 360 Ghar AI Property Search



An AI-powered property discovery prototype built as part of the 360 Ghar Software Developer Intern Assignment.



The application allows users to search for properties using natural language queries such as:



> "2BHK in Sector 50 Gurgaon under 80 lakhs, near a school with good sunlight"



The query is processed using an LLM through OpenRouter to extract structured filters and return matching properties from a mock dataset. Users can then view AI-generated explanations describing why a particular property matches their requirements.



\---



\## Features



\### Natural Language Property Search



\* Accepts conversational property search queries.

\* Uses OpenRouter to convert user intent into structured filters.

\* Filters properties based on budget, location, BHK type, amenities, and preferences.



\### AI-Powered Match Analysis



\* Generates personalized property explanations.

\* Explains why a property is a good fit for the user's search requirements.



\### Property Comparison



\* Compare selected properties side-by-side.

\* Highlights differences in price, area, amenities, and other key attributes.



\### Modern Responsive UI



\* Clean and user-friendly interface.

\* Interactive property cards and modal views.

* Contains voice based search as well.



\## Tech Stack



\* React

\* Vite

\* JavaScript (ES6+)

\* OpenRouter API

\* CSS



\---



\## OpenRouter Model Choice



Model Used:



```text

meta-llama/llama-3-8b-instruct:free

```



\### Why This Model?



\* Free and accessible through OpenRouter.

\* Good instruction-following capabilities.

\* Reliable for query parsing and summary generation.

\* Fast enough for real-time property search interactions.



\---



\## Project Architecture



The application follows a simple frontend-only architecture.



\### Flow



1\. User enters a natural language property query.

2\. Query is sent to OpenRouter.

3\. The LLM extracts structured filters such as:



&#x20;  \* BHK

&#x20;  \* Budget

&#x20;  \* Sector

&#x20;  \* Amenities

&#x20;  \* Preferences

4\. Properties are filtered from a mock JSON dataset.

5\. Matching properties are displayed as cards.

6\. When a property is opened, a second OpenRouter request generates a personalized AI summary.



\### Folder Structure



```text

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



