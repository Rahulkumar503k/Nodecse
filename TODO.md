# TODO List for Travel Planner Enhancements

## 1. Fix Hotel Display in DestinationPage

- Ensure hotels are displayed properly, using fallbacks if API fails.
- Verify rendering of hotel cards.

## 2. Add Fun Activities Selection in DestinationPage

- Add hardcoded activities per city (e.g., Delhi: Red Fort, Goa: Beach, etc.).
- Allow user to select activities with checkboxes or similar.
- Include activities in the state passed to next page.

## 3. Modify ReviewSelection for Multiple Selections

- Save current selection to localStorage (array of trips).
- Add "Add Another City" button to go back to Dashboard.
- Add "Proceed to Summary" button to go to TripSummary.

## 4. Create TripSummary.jsx

- Display all selected cities/hotels/activities/dates from localStorage.
- Add edit buttons per city to go back to DestinationPage for that city.
- Add confirm button to go to ThankYou.

## 5. Update App.jsx

- Add route for /tripsummary pointing to TripSummary component.

## 6. Enhance Styling for Beauty

- Add more gradients, animations, and modern UI elements across pages.
- Improve responsiveness and visual appeal.

## 7. Minor Updates to ThankYou

- Optionally add a back to summary button if needed.
