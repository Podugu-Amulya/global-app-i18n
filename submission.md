# Submission Details and Build Instructions

## Build Commands
The following command was used to create the final optimized production build, ready for deployment, which addresses the Lighthouse performance requirement.

* **Production Build Command:**
    ```bash
    npm run build
    ```

## Testing Commands
While automated unit and integration tests are typically implemented, for this submission, functional validation relies on the following command:

* **Run Development Server for Manual Testing:**
    ```bash
    npm start
    ```

## Automated Checks
The `build` folder contains the final artifacts for the automatic Lighthouse check. The implementation includes:
* Use of `i18next` and `react-i18next`.
* Heavy favor of logical CSS properties for RTL styling.
* Leveraging the native `Intl` JavaScript API for number and date formatting.