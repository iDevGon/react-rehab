import type { MissionLocaleBundle } from "../types";

export const en: MissionLocaleBundle = {
  app: {
    appEyebrow: "React Rehab",
    appTitle: "Mission Runner",
    appSummary:
      "Work through focused React missions, verify behavior, then reflect before moving on.",
    navLabel: "Missions",
    currentMission: "Current Mission",
    reviewed: "Reviewed",
    markReviewed: "Mark reviewed",
    progressReviewed: "reviewed",
    requirements: "Requirements",
    manualVerification: "Manual Verification",
    retrospective: "Retrospective",
    retrospectiveLocked:
      "Locked until you mark the mission reviewed after testing and browser verification.",
    testCommand: "Test Command",
    targetFile: "Target File",
    missionWorkspace: "Mission workspace",
    missionDetails: "Mission details",
    livePreview: "Live Preview",
    exerciseSurface: "Exercise Surface",
    languageLabel: "Language",
    english: "English",
    korean: "Korean",
    noMissions: "No missions configured."
  },
  missions: [
    {
      id: "filterable-list",
      title: "Filterable List",
      summary: "Search, filter, and render an empty state.",
      targetFile: "apps/web/src/missions/filterable-list/Exercise.tsx",
      requirements: [
        "Search items by name",
        "Filter by category",
        "Show an empty state when no results match"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/filterable-list/Exercise.test.tsx",
      verification: [
        "Typing in search narrows the visible results",
        "Choosing a category narrows the visible results",
        "No matches shows a clear empty state"
      ],
      retrospective: [
        "Keep the source data unchanged while filtering",
        "Derive visible items from search text and category",
        "Make the empty state depend on the derived result list"
      ]
    },
    {
      id: "validated-modal-form",
      title: "Validated Modal Form",
      summary: "Build a contact invitation modal with multi-field validation.",
      targetFile: "apps/web/src/missions/validated-modal-form/Exercise.tsx",
      requirements: [
        "Open the modal from the Add contact button",
        "Close the modal with Escape",
        "Validate name, email, role, start date, and invitation consent",
        "Reject duplicate saved emails",
        "Clear only the edited field's error when it becomes valid",
        "Render a saved contact with name, email, role, and start date"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/validated-modal-form/Exercise.test.tsx",
      verification: [
        "Add contact opens a dialog",
        "Escape closes the dialog without saving",
        "Empty submit shows every required-field error",
        "Invalid name, email, and past date show specific errors",
        "Duplicate email keeps the dialog open with an error",
        "Valid submit adds the full contact and closes the dialog"
      ],
      retrospective: [
        "Separate transient form state from saved contact data",
        "Derive validation from current form values and saved contacts",
        "Keep field-level errors scoped to the field that caused them"
      ]
    },
    {
      id: "derived-state",
      title: "Derived State",
      summary: "Calculate cart totals and selection from source rows.",
      targetFile: "apps/web/src/missions/derived-state/Exercise.tsx",
      requirements: [
        "Derive total quantity from cart rows",
        "Derive total price from cart rows",
        "Track selected rows and derive selected count",
        "Update derived values when quantities change"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/derived-state/Exercise.test.tsx",
      verification: [
        "Initial totals match the cart rows",
        "Checking rows updates selected count",
        "Quantity buttons update item quantities and totals"
      ],
      retrospective: [
        "Store the smallest useful source state",
        "Calculate totals from current rows during render",
        "Avoid duplicating values that can be derived"
      ]
    },
    {
      id: "api-error-handling",
      title: "API Error Handling",
      summary:
        "Handle MSW API loading, success, failure, retry, and error clearing.",
      targetFile: "apps/web/src/missions/api-error-handling/Exercise.tsx",
      requirements: [
        "Call GET /api/profile from the loader",
        "Show loading while the API request is pending",
        "Render profile data after success",
        "Render an error after failure",
        "Retry a failed request",
        "Clear stale errors before a new request starts"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/api-error-handling/Exercise.test.tsx",
      verification: [
        "Load profile enters a loading state",
        "Successful requests render name, email, and project",
        "Failed requests render an accessible error",
        "Retry can recover and clears the old error"
      ],
      retrospective: [
        "Model async work as explicit loading, data, and error state",
        "Clear stale errors when starting new work",
        "Keep retry behavior on the same request path"
      ]
    },
    {
      id: "crud-board",
      title: "CRUD Board",
      summary: "Create, select, edit, delete, and clear board cards.",
      targetFile: "apps/web/src/missions/crud-board/Exercise.tsx",
      requirements: [
        "Add a new card from the title field",
        "Select a card for editing",
        "Save edits to the selected card",
        "Delete the selected card",
        "Clear selection without deleting"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/crud-board/Exercise.test.tsx",
      verification: [
        "Adding creates a visible card",
        "Selecting a card fills the editor",
        "Saving edits updates the selected card",
        "Deleting removes only the selected card",
        "Clearing selection leaves cards intact"
      ],
      retrospective: [
        "Keep the card list and selected id as the source state",
        "Use form state for drafts before committing changes",
        "Reset selection state after delete or clear actions"
      ]
    },
    {
      id: "performance-pass",
      title: "Performance Pass",
      summary: "Preserve behavior while avoiding unnecessary expensive work.",
      targetFile: "apps/web/src/missions/performance-pass/Exercise.tsx",
      requirements: [
        "Keep project filtering behavior correct",
        "Avoid repeating expensive filtering for unrelated state changes",
        "Expose calculation count so improvements can be verified"
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/performance-pass/Exercise.test.tsx",
      verification: [
        "Filtering still changes the visible projects",
        "Toggling unrelated UI state does not rerun filtering",
        "The calculation count stays stable for unrelated updates"
      ],
      retrospective: [
        "Identify which state changes should affect expensive work",
        "Memoize only values that are costly or unstable",
        "Keep optimizations tied to measured behavior"
      ]
    },
    {
      id: "debounced-search",
      title: "Debounced Search",
      summary: "Reduce search API requests while typing.",
      targetFile: "apps/web/src/missions/debounced-search/Exercise.tsx",
      requirements: [
        "Update the input immediately; request only after 300 ms of inactivity.",
        "Do not request blank queries; clear results and cancel scheduled work on clear or unmount.",
        "Render only results matching the latest query; keep the request counter accurate."
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/debounced-search/Exercise.test.tsx",
      verification: [
        "Type several letters quickly and check that only one request is sent.",
        "Clear the input before the delay and verify no request occurs.",
        "Change the query while a request is pending and check that old results never replace new ones."
      ],
      retrospective: [
        "How does debounce differ from throttle?",
        "How do cleanup and stale responses affect correctness?"
      ]
    },
    {
      id: "throttled-scroll",
      title: "Throttled Scroll",
      summary: "Limit scroll progress updates during continuous scrolling.",
      targetFile: "apps/web/src/missions/throttled-scroll/Exercise.tsx",
      requirements: [
        "Update progress immediately on the first scroll.",
        "During scrolling, commit updates at most once per 100 ms and eventually show the latest position.",
        "Cancel pending updates on unmount; keep the update counter accurate."
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/throttled-scroll/Exercise.test.tsx",
      verification: [
        "Scroll continuously and compare update count with the unoptimized starter.",
        "Stop scrolling and confirm the final progress is correct."
      ],
      retrospective: [
        "Why is debounce unsuitable for continuous progress?",
        "How do leading and trailing updates differ?"
      ]
    },
    {
      id: "animation-frame",
      title: "Animation Frame",
      summary: "Batch drag preview updates using requestAnimationFrame.",
      targetFile: "apps/web/src/missions/animation-frame/Exercise.tsx",
      requirements: [
        "Track pointer movement only during a drag; keep the latest coordinates.",
        "Commit the latest coordinates at most once per animation frame using requestAnimationFrame.",
        "Preserve the final position on release and cancel pending frames on cancel or unmount."
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/animation-frame/Exercise.test.tsx",
      verification: [
        "Drag quickly and observe the preview and update count.",
        "Release the pointer and check that subsequent movement does not change the position."
      ],
      retrospective: [
        "How does frame scheduling differ from fixed timer throttling?",
        "Why store pending coordinates separately from rendered state?"
      ]
    },
    {
      id: "concurrent-rendering",
      title: "Concurrent Rendering",
      summary:
        "Keep search input and category controls responsive while rendering a large list.",
      targetFile: "apps/web/src/missions/concurrent-rendering/Exercise.tsx",
      requirements: [
        "Keep controlled search input urgent; use useDeferredValue for the slow results.",
        "Use useTransition for category changes; expose pending and stale feedback without disabling controls.",
        "Separate and memoize the expensive results component; keep results correct after updates settle."
      ],
      testCommand:
        "pnpm --filter @react-rehab/web test src/missions/concurrent-rendering/Exercise.test.tsx",
      verification: [
        "Type quickly while the large result list is rendering; observe responsive input and stale feedback.",
        "Switch categories rapidly; verify pending feedback and final results."
      ],
      retrospective: [
        "How do deferred values and transitions differ from debounce?",
        "Why must the slow work be isolated from urgent renders?"
      ]
    }
  ]
};
