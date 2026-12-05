import type { MissionLocaleBundle } from "../types";

export const en: MissionLocaleBundle = {
  app: {
    appEyebrow: "React Rehab",
    appTitle: "Mission Runner",
    appSummary:
      "Implement each React mission, verify its behavior, and mark it complete.",
    navLabel: "Missions",
    currentMission: "Current Mission",
    completed: "Completed",
    markCompleted: "Mark complete",
    undoCompleted: "Undo completion",
    progressCompleted: " completed",
    requirements: "Requirements",
    manualVerification: "Verify manually",
    uiLabels: "UI labels and test contract",
    uiLabelsDescription:
      "Use these English labels in your implementation. Preserve fixture data and option values.",
    referenceTitle: "Target screen",
    referenceDescription:
      "An example of the finished behavior. Visual styling is up to you.",
    testCommand: "Test Command",
    copyCommand: "Copy",
    commandCopied: "Copied",
    copyFailed: "Could not copy. Please copy the command manually.",
    targetFile: "Target File",
    missionWorkspace: "Mission workspace",
    missionDetails: "Mission details",
    livePreview: "Live Preview",
    exerciseSurface: "Exercise Surface",
    languageLabel: "Language",
    english: "English",
    korean: "한국어",
    noMissions: "No missions configured."
  },
  missions: [
    {
      id: "filterable-list",
      title: "Filterable List",
      summary: "Make a trip inventory searchable by name and category.",
      targetFile: "apps/web/src/missions/filterable-list/Exercise.tsx",
      requirements: [
        "Filter items by name, ignoring case.",
        "Filter by the selected category; All categories removes that restriction.",
        "Apply both filters together.",
        "Show ‘No items match’ only when there are no matches.",
        "Do not mutate the original inventory."
      ],
      uiLabels: ["Search items", "Category", "No items match"],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/filterable-list/Exercise.en.test.tsx",
      verification: [
        "Searching with mixed case gives the same results.",
        "Combining mug with clothing shows no matches.",
        "Clearing the query and category restores all three items."
      ]
    },
    {
      id: "validated-modal-form",
      title: "Validated Modal Form",
      summary: "Build a new-contact modal for a team contact list.",
      targetFile: "apps/web/src/missions/validated-modal-form/Exercise.tsx",
      requirements: [
        "Open an accessible ‘New contact’ dialog from Add contact. Give every input an accessible label.",
        "Use text inputs for name/email, a role select (Designer, Engineer, PM), date input and invitation checkbox.",
        "Trim the name and email; require at least two name characters, a valid email and no duplicates.",
        "Require a role, a start date today or later, and invitation consent.",
        "Keep invalid submissions open with field errors; clear only the error of a field that becomes valid.",
        "Store valid contacts in React state, close and reset the form, and list name, email, role and start date.",
        "Cancel or Escape closes without saving. Do not send email or persist to a server."
      ],
      uiLabels: [
        "Add contact",
        "New contact",
        "Name",
        "Email",
        "Role",
        "Start date",
        "Send invitation email",
        "Save contact",
        "Cancel",
        "Name is required",
        "Name must be at least 2 characters",
        "Email is required",
        "Enter a valid email address",
        "Email already exists",
        "Role is required",
        "Start date is required",
        "Start date cannot be in the past",
        "Invitation consent is required"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/validated-modal-form/Exercise.en.test.tsx",
      verification: [
        "Open the modal and submit an empty form; all required-field errors appear.",
        "Submit a one-character name, invalid email and yesterday's date; each has its own error.",
        "Correct only the name; other errors remain.",
        "Save valid values, then reopen: the contact is listed and the form is empty.",
        "Submit an existing email; the modal stays open with a duplicate error.",
        "Cancel and Escape leave the list unchanged."
      ]
    },
    {
      id: "derived-state",
      title: "Derived State",
      summary:
        "Calculate quantity, price and selected count from the cafe cart.",
      targetFile: "apps/web/src/missions/derived-state/Exercise.tsx",
      requirements: [
        "Sum quantities from the current cart rows.",
        "Calculate total price from unit prices and quantities.",
        "Display the number of checked rows.",
        "Update quantities and totals immediately; quantities cannot go below zero.",
        "Do not store derived totals as duplicate state."
      ],
      uiLabels: [
        "Total quantity",
        "Total price",
        "Selected items",
        "Increase Coffee Beans",
        "Decrease Paper Filters"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/derived-state/Exercise.en.test.tsx",
      verification: [
        "Initial totals are 6 and $74.00.",
        "Check Coffee Beans and Paper Filters: selected count is 2.",
        "Increase Coffee Beans and decrease Paper Filters once: totals are 6 and $90.00.",
        "Repeated decreases cannot make quantity negative."
      ]
    },
    {
      id: "api-error-handling",
      title: "API Error Handling",
      summary:
        "Build a profile loader with loading, success, failure and retry states.",
      targetFile: "apps/web/src/missions/api-error-handling/Exercise.tsx",
      requirements: [
        "Load profile calls GET /api/profile.",
        "The failure toggle requests GET /api/profile?fail=true.",
        "Show a loading status while the request is pending.",
        "Render the response name, email and project on success.",
        "Render an accessible alert on failure.",
        "Retry uses the same request flow; clear stale errors when starting and replace them with data on success."
      ],
      uiLabels: [
        "Load profile",
        "Make next request fail",
        "Loading profile",
        "Could not load profile",
        "Retry"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/api-error-handling/Exercise.en.test.tsx",
      verification: [
        "Load the profile: loading appears before Ada Lovelace's data.",
        "Enable the failure toggle and load: an error appears.",
        "Disable failure and retry: the old error clears immediately, then data appears."
      ]
    },
    {
      id: "crud-board",
      title: "CRUD Board",
      summary:
        "Build a small task board where cards can be created, selected, renamed and deleted.",
      targetFile: "apps/web/src/missions/crud-board/Exercise.tsx",
      requirements: [
        "Add a new selectable card from the title input and clear the input.",
        "Selecting a card loads its title into the editor.",
        "Save changes updates only the selected card.",
        "Delete removes only the selected card and clears selection.",
        "Clear selection keeps all cards and clears the editor.",
        "Use stable card IDs and keep draft values separate from committed cards."
      ],
      uiLabels: [
        "Card title",
        "Add card",
        "Selected card title",
        "Save changes",
        "Delete selected",
        "Clear selection",
        "No card selected"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/crud-board/Exercise.en.test.tsx",
      verification: [
        "Add Ship starter: the card appears and the creation input clears.",
        "Select Write mission tests, rename and save: only that card changes.",
        "Delete the selected card: other cards remain.",
        "Select another card and clear: the list remains and the editor resets."
      ]
    },
    {
      id: "performance-pass",
      title: "Performance Pass",
      summary:
        "Preserve project filtering while eliminating expensive recalculations on density toggles.",
      targetFile: "apps/web/src/missions/performance-pass/Exercise.tsx",
      requirements: [
        "Preserve project name filtering.",
        "Recalculate when the filter text changes.",
        "Avoid repeating expensive filtering when unrelated state, such as density, changes.",
        "Keep the visible counter tied to real calculations."
      ],
      uiLabels: ["Filter projects", "Toggle density", "Calculation runs"],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/performance-pass/Exercise.en.test.tsx",
      verification: [
        "Search deck: Deck Builder appears.",
        "Toggle density repeatedly: the calculation counter stays unchanged.",
        "Change the query: results and calculation count update."
      ]
    },
    {
      id: "debounced-search",
      title: "Debounced Search",
      summary:
        "Reduce the number of search API requests from the starter, which searches on every keystroke.",
      targetFile: "apps/web/src/missions/debounced-search/Exercise.tsx",
      requirements: [
        "Reflect input immediately.",
        "Call GET /api/search?q=<query> only after 300ms without typing.",
        "Do not request blank or whitespace-only queries; clear results.",
        "Cancel scheduled requests when clearing or unmounting.",
        "Prevent stale responses from overwriting current results; display the actual request count."
      ],
      uiLabels: ["Results", "Request count"],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/debounced-search/Exercise.en.test.tsx",
      verification: [
        "Type deck quickly: input appears immediately and one request fires after 300ms.",
        "Clear the query during the wait: no request fires.",
        "Change the query to route while a request is pending: older results cannot overwrite it.",
        "Clearing the query keeps results empty even if an older response arrives."
      ]
    },
    {
      id: "throttled-scroll",
      title: "Throttled Scroll",
      summary:
        "Improve a scroll progress display that currently updates on every event.",
      targetFile: "apps/web/src/missions/throttled-scroll/Exercise.tsx",
      requirements: [
        "Update progress immediately on the first scroll event.",
        "Round the scroll offset divided by scrollable distance to a percentage.",
        "During continuous scrolling, update at least 100ms apart and commit the latest position at the end of the interval.",
        "Cancel pending updates on unmount and display the actual update count."
      ],
      uiLabels: ["Scrollable article", "Scroll progress", "Update count"],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/throttled-scroll/Exercise.en.test.tsx",
      verification: [
        "The first scroll immediately updates progress.",
        "Multiple events within 100ms do not trigger intermediate updates.",
        "The final position is reflected after scrolling stops."
      ]
    },
    {
      id: "animation-frame",
      title: "Animation Frame",
      summary:
        "Improve the starter that updates coordinates on every pointer move.",
      targetFile: "apps/web/src/missions/animation-frame/Exercise.tsx",
      requirements: [
        "Track relative coordinates from the starting point only while dragging.",
        "Commit the latest coordinates at most once per animation frame using requestAnimationFrame.",
        "Keep the final drag position on release, even before a scheduled frame runs.",
        "Discard uncommitted movement on pointer cancel; cancel scheduled frames on cancellation or unmount.",
        "Keep the actual update count."
      ],
      uiLabels: ["Drag surface", "Position", "Update count"],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/animation-frame/Exercise.en.test.tsx",
      verification: [
        "Drag rapidly: at most one update per frame, using the latest coordinates.",
        "Release before a frame fires: the final position is preserved.",
        "Cancel discards pending movement; subsequent pointer moves after release do not change position."
      ]
    },
    {
      id: "concurrent-rendering",
      title: "Concurrent Rendering",
      summary:
        "Improve search and category responsiveness while rendering 1,200 expensive rows.",
      targetFile: "apps/web/src/missions/concurrent-rendering/Exercise.tsx",
      requirements: [
        "Update the input immediately and use useDeferredValue for the slow list.",
        "Use useTransition for category changes without blocking input.",
        "Distinguish stale search results from pending category changes and show Ready when both finish.",
        "Separate and memoize the expensive list; keep the 1,200 rows and artificial rendering cost.",
        "Render accurate results for the final query and category."
      ],
      uiLabels: ["Design", "Results", "Render status", "Ready"],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/concurrent-rendering/Exercise.en.test.tsx",
      verification: [
        "Type Item 42 rapidly: the input reflects each keystroke immediately.",
        "While previous results are shown, the stale state is visible.",
        "Switch to Design: observe pending state and final Design Item 42 result.",
        "When both updates finish, Ready appears."
      ]
    }
  ]
};
