import { describe, expect, test } from "vitest";
import { formatMissionReport, type MissionReportFile } from "./missionReporter";

describe("formatMissionReport", () => {
  test("renders mission requirements with emoji statuses in a table", () => {
    const files: MissionReportFile[] = [
      {
        filepath:
          "/repo/apps/web/src/missions/filterable-list/Exercise.test.tsx",
        tests: [
          { name: "searches items by name", state: "pass" },
          { name: "shows an empty state when no items match", state: "fail" }
        ]
      },
      {
        filepath:
          "/repo/apps/web/src/missions/validated-modal-form/Exercise.test.tsx",
        tests: [{ name: "closes the modal with Escape", state: "skip" }]
      }
    ];

    expect(formatMissionReport(files)).toBe(
      [
        "",
        "Mission Test Results",
        "",
        "┌──────────────────────┬──────────────────────────────────────────┬─────────┐",
        "│ Mission              │ Requirement                              │ Result  │",
        "├──────────────────────┼──────────────────────────────────────────┼─────────┤",
        "│ Filterable List      │ searches items by name                   │ ✅ PASS │",
        "│ Filterable List      │ shows an empty state when no items match │ ❌ FAIL │",
        "│ Validated Modal Form │ closes the modal with Escape             │ ⏭️ SKIP │",
        "└──────────────────────┴──────────────────────────────────────────┴─────────┘",
        ""
      ].join("\n")
    );
  });
  test("distinguishes Korean and English test suites", () => {
    const report = formatMissionReport([
      {
        filepath:
          "/repo/apps/web/src/missions/filterable-list/Exercise.ko.test.tsx",
        tests: [{ name: "상품 이름으로 검색한다", state: "pass" }]
      },
      {
        filepath:
          "/repo/apps/web/src/missions/filterable-list/Exercise.en.test.tsx",
        tests: [{ name: "searches items by name", state: "pass" }]
      }
    ]);
    expect(report).toContain("Filterable List (KO)");
    expect(report).toContain("Filterable List (EN)");
    expect(report).toContain("상품 이름으로 검색한다");
  });
  test("uses Korean report headers for a Korean-only test run", () => {
    const report = formatMissionReport([
      {
        filepath:
          "/repo/apps/web/src/missions/filterable-list/Exercise.ko.test.tsx",
        tests: [{ name: "상품 이름으로 검색한다", state: "pass" }]
      }
    ]);
    expect(report).toContain("미션 테스트 결과");
    expect(report).toContain("요구사항");
  });
});
