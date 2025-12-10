## Video Demonstration Link

The short video (2-4 minutes) demonstrating the application's features, including the RTL layout flip and locale-specific data formatting, can be found here:

* **Project Demo Video Link:** https://drive.google.com/file/d/1iPGqGkM9RE5VnPPQayCiBLSX2yEneZm9/view?usp=sharing



# Internationalized Single-Page Application (i18n/L10n)

## Project Objective
This project implements a sophisticated, multilingual Single-Page Application (SPA) designed for a global audience. It demonstrates comprehensive internationalization (i18n), localization (l10n), and right-to-left (RTL) support for a seamless, culturally-aware user experience. The goal is to create a performant and culturally-aware application that is critical for any product aiming for a worldwide market.

## Core Features Implemented
* **Multilingual Support:** The application supports four languages: English (LTR), Spanish (LTR), Japanese (LTR), and Arabic (RTL).
* **Localization (l10n):** Dates, numbers, currency, and relative time are automatically formatted according to the selected locale using the native JavaScript `Intl` API.
* **Right-to-Left (RTL) Support:** The entire application layout dynamically adjusts when the Arabic language is selected. This was achieved by heavily favoring CSS logical properties (e.g., `margin-inline-start`).
* **Persistence:** The user's language choice is saved across sessions using `localStorage`.
* **SEO:** Correct `hreflang` meta tags are generated in the document `<head>` to signal alternate language pages to search engines.
* **Performance:** The optimized production build is designed to pass automated Lighthouse checks with a score of 90+.

## Setup and Local Execution Instructions
Follow these steps to set up the project, install dependencies, run it locally, and execute the test suite (manual testing in this case):

1.  **Clone the Repository:** (Once uploaded to GitHub)
    ```bash
    git clone [Your Repository URL Here]
    cd global-app
    ```
2.  **Install Dependencies:** We use the `--legacy-peer-deps` flag to ensure the compatibility of all required libraries.
    ```bash
    npm install --legacy-peer-deps
    ```
3.  **Start the Development Server:**
    ```bash
    npm start
    ```
    The application will open in your browser, typically at `http://localhost:3000` or `http://localhost:3001`.

## Deployment Information
* **Publicly Accessible URL:** [Insert the URL where you hosted the project here]
* **Build Command:** The project uses `react-scripts build` to create a production-ready folder.
    ```bash
    npm run build
    ```