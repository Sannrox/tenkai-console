// @vitest-environment happy-dom
import { act } from "react";
import { createRoot, type Root } from "react-dom/client";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  ActionsMenu,
  ConfirmButton,
  headingCount,
  ObjectPage,
  PageActionsProvider,
  usePageActions,
} from "./kit";
import { reloadSaved, useSaved } from "./saved";

(globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let root: Root;
let container: HTMLElement;

beforeEach(() => {
  container = document.createElement("div");
  document.body.append(container);
  root = createRoot(container);
});

afterEach(async () => {
  await act(async () => {
    root.unmount();
  });
  container.remove();
  localStorage.clear();
  reloadSaved();
});

describe("ObjectPage", () => {
  it("shows one name, status, properties, tabs, attention, main and linked", async () => {
    await act(async () => {
      root.render(
        <ObjectPage
          kind="Environment"
          name="prod"
          status="unhealthy"
          actions={<ActionsMenu items={[{ label: "Hold delivery", onClick: () => undefined }]} />}
          properties={[
            { label: "Instances", value: "3" },
            { label: "Owner", value: "platform-team" },
          ]}
          tabs={<nav>Overview</nav>}
          attention={<p>api-1 health check failing</p>}
          main={
            <table>
              <tbody>
                <tr>
                  <td>api-1</td>
                </tr>
              </tbody>
            </table>
          }
          linked={<p>plan 41</p>}
        />,
      );
    });
    expect(container.querySelector("h1")?.textContent).toBe("prod");
    expect(container.textContent).not.toMatch(/^Environment/);
    expect(container.querySelector("h1")?.previousElementSibling).toBeNull();
    expect(container.textContent).toContain("unhealthy");
    expect(container.textContent).toContain("Instances");
    expect(container.textContent).toContain("platform-team");
    expect(container.textContent).toContain("Overview");
    expect(container.textContent).toContain("api-1 health check failing");
    expect(container.textContent).toContain("plan 41");
    await act(async () => {
      [...container.querySelectorAll("button")]
        .find((button) => button.getAttribute("aria-label") === "Actions")
        ?.click();
    });
    expect(container.textContent).toContain("Hold delivery");
  });

  it("pins from the star and records the object as recent", async () => {
    await act(async () => {
      root.render(<ObjectPage kind="Environment" name="prod" />);
    });
    expect(useSaved.getState().recent[0]).toEqual({
      kind: "environment",
      name: "prod",
      id: "prod",
    });
    const pin = [...container.querySelectorAll("button")].find(
      (button) => button.getAttribute("aria-label") === "Pin",
    );
    expect(pin).toBeTruthy();
    await act(async () => {
      pin?.click();
    });
    expect(useSaved.getState().pins[0]?.name).toBe("prod");
    expect(container.querySelector('[aria-label="Unpin"]')).toBeTruthy();
  });
});

describe("ActionsMenu", () => {
  it("marks Retry as needed with a static point, not a count", async () => {
    await act(async () => {
      root.render(<ActionsMenu needed items={[{ label: "Retry", onClick: () => undefined }]} />);
    });
    const trigger = container.querySelector('[aria-label="Actions"]');
    expect(trigger?.getAttribute("data-needed")).toBe("true");
    expect(trigger?.querySelector(".bg-danger")).toBeTruthy();
    expect(trigger?.textContent).toBe("Actions");
  });

  it("keeps ConfirmButton two-click inside the open menu", async () => {
    const sent: string[] = [];
    await act(async () => {
      root.render(
        <ActionsMenu>
          <ConfirmButton
            label="Reconcile"
            confirm="Run one reconcile tick"
            disabled={false}
            onConfirm={() => sent.push("tick")}
          />
        </ActionsMenu>,
      );
    });
    await act(async () => {
      container
        .querySelector('[aria-label="Actions"]')
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(container.textContent).toContain("Reconcile");
    await act(async () => {
      [...container.querySelectorAll("button")]
        .find((button) => button.textContent === "Reconcile")
        ?.click();
    });
    expect(container.textContent).toContain("Run one reconcile tick");
    expect(container.textContent).toContain("Cancel");
    expect(container.querySelector('[aria-label="Actions"]')?.getAttribute("data-needed")).toBe(
      "true",
    );
    expect(sent).toEqual([]);
    await act(async () => {
      [...container.querySelectorAll("button")]
        .find((button) => button.textContent === "Run one reconcile tick")
        ?.click();
    });
    expect(sent).toEqual(["tick"]);
  });

  const openMenu = async () => {
    await act(async () => {
      root.render(<ActionsMenu items={[{ label: "Retry", onClick: () => undefined }]} />);
    });
    const trigger = container.querySelector<HTMLButtonElement>('[aria-label="Actions"]');
    await act(async () => {
      trigger?.click();
    });
    expect(container.querySelector("[role='menu']")).toBeTruthy();
    return trigger;
  };
  const press = (target: EventTarget, init: KeyboardEventInit) =>
    act(async () => {
      target.dispatchEvent(new KeyboardEvent("keydown", { bubbles: true, ...init }));
    });
  const pointerDown = (target: EventTarget) =>
    act(async () => {
      target.dispatchEvent(new MouseEvent("pointerdown", { bubbles: true }));
    });

  it("closes on Escape and returns focus to the trigger", async () => {
    const trigger = await openMenu();
    await press(document.body, { key: "Escape" });
    expect(container.querySelector("[role='menu']")).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });

  it("closes on a press outside the menu, not inside it", async () => {
    await openMenu();
    await pointerDown(container.querySelector("[role='menu'] button")!);
    expect(container.querySelector("[role='menu']")).toBeTruthy();
    await pointerDown(document.body);
    expect(container.querySelector("[role='menu']")).toBeNull();
  });

  it("puts the unknown sentence in the menu as a status line", async () => {
    await act(async () => {
      root.render(
        <ActionsMenu
          needed
          status="No answer from the server; the outcome is unknown until the next inspect."
          items={[{ label: "Reconcile", onClick: () => undefined }]}
        />,
      );
    });
    await act(async () => {
      container
        .querySelector('[aria-label="Actions"]')
        ?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(container.querySelector("[role='status']")?.textContent).toBe(
      "No answer from the server; the outcome is unknown until the next inspect.",
    );
  });
});

const Probe = () => {
  const slot = usePageActions();
  const labels = (slot?.items ?? []).map((item) => item.label).join(",");
  return <div data-probe={labels}>{labels}</div>;
};

describe("page actions for search", () => {
  it("publishes this page's Actions items and clears them when omitted", async () => {
    await act(async () => {
      root.render(
        <PageActionsProvider>
          <ActionsMenu items={[{ label: "Retry", onClick: () => undefined }]} />
          <Probe />
        </PageActionsProvider>,
      );
    });
    expect(container.querySelector("[data-probe]")?.getAttribute("data-probe")).toBe("Retry");
    await act(async () => {
      root.render(
        <PageActionsProvider>
          <Probe />
        </PageActionsProvider>,
      );
    });
    expect(container.querySelector("[data-probe]")?.getAttribute("data-probe")).toBe("");
  });
});

describe("headingCount", () => {
  it("keeps incomplete and unknown in the count slot", () => {
    expect(headingCount("4 environments", "incomplete")).toBe("4 environments · list incomplete");
    expect(headingCount("12 environments", "unknown")).toBe("12 environments · outcome unknown");
    expect(headingCount("6 instances")).toBe("6 instances");
  });
});

describe("ActionsMenu", () => {
  it("lists entries as menu items, focuses the first and moves with arrow keys", async () => {
    await act(async () => {
      root.render(
        <ActionsMenu
          items={[
            { label: "Hold delivery", onClick: () => undefined },
            { label: "Resume", onClick: () => undefined, disabled: true },
            { label: "Retire", onClick: () => undefined },
          ]}
        >
          <ConfirmButton
            label="Reconcile"
            confirm="Run one tick"
            disabled={false}
            onConfirm={() => undefined}
          />
        </ActionsMenu>,
      );
    });
    const trigger = container.querySelector<HTMLButtonElement>('button[aria-label="Actions"]');
    expect(trigger?.getAttribute("aria-haspopup")).toBe("menu");
    await act(async () => {
      trigger?.click();
    });
    const menu = container.querySelector<HTMLElement>('[role="menu"]');
    const names = [...(menu?.querySelectorAll('[role="menuitem"]') ?? [])].map(
      (item) => item.textContent,
    );
    expect(names).toEqual(["Hold delivery", "Resume", "Retire", "Reconcile"]);
    const focused = () => document.activeElement?.textContent;
    expect(focused()).toBe("Hold delivery");
    const press = (key: string) =>
      act(async () => {
        menu?.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
      });
    await press("ArrowDown");
    expect(focused()).toBe("Retire");
    await press("ArrowDown");
    expect(focused()).toBe("Reconcile");
    await press("ArrowDown");
    expect(focused()).toBe("Hold delivery");
    await press("ArrowUp");
    expect(focused()).toBe("Reconcile");
    await press("Home");
    expect(focused()).toBe("Hold delivery");
    await press("End");
    expect(focused()).toBe("Reconcile");
  });
});

describe("ActionsMenu pick", () => {
  it("returns focus to Actions when the picked item acts at once", async () => {
    let retried = 0;
    await act(async () => {
      root.render(<ActionsMenu items={[{ label: "Retry", onClick: () => (retried += 1) }]} />);
    });
    const trigger = container.querySelector<HTMLButtonElement>('button[aria-label="Actions"]');
    await act(async () => {
      trigger?.click();
    });
    await act(async () => {
      container.querySelector<HTMLButtonElement>('[role="menuitem"]')?.click();
    });
    expect(retried).toBe(1);
    expect(container.querySelector('[role="menu"]')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});
