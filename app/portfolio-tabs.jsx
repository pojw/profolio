"use client";

import { useSyncExternalStore } from "react";

const tabs = [
  { id: "projects", label: "Projects", heading: "Projects" },
  { id: "experience", label: "Experience", heading: "Experience" },
  { id: "certificates", label: "Certificates", heading: "Certificates" },
];
const defaultTab = tabs[0].id;

function selectedTab() {
  const hash = window.location.hash.slice(1);
  return tabs.find((tab) => tab.id === hash)?.id ?? defaultTab;
}

function subscribe(onChange) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

export default function PortfolioTabs({ children }) {
  const activeTab = useSyncExternalStore(subscribe, selectedTab, () => defaultTab);

  function activate(id) {
    window.location.assign(`#${id}`);
  }

  function moveFocus(event, index) {
    const lastIndex = tabs.length - 1;
    const positions = {
      ArrowLeft: (index + lastIndex) % tabs.length,
      ArrowRight: (index + 1) % tabs.length,
      Home: 0,
      End: lastIndex,
    };
    const position = positions[event.key];
    if (position === undefined) return;

    event.preventDefault();
    const { id } = tabs[position];
    activate(id);
    document.getElementById(`tab-${id}`)?.focus();
  }

  return (
    <>
      <div className="work-switch" role="tablist" aria-label="Portfolio sections">
        {tabs.map(({ id, label }, index) => (
          <button
            key={id}
            id={`tab-${id}`}
            type="button"
            role="tab"
            aria-selected={id === activeTab}
            aria-controls={`panel-${id}`}
            tabIndex={id === activeTab ? 0 : -1}
            onClick={() => activate(id)}
            onKeyDown={(event) => moveFocus(event, index)}
          >
            {label}
          </button>
        ))}
      </div>
      {tabs.map(({ id, heading }) => (
        <section
          key={id}
          id={`panel-${id}`}
          className="work-panel"
          role="tabpanel"
          aria-labelledby={`tab-${id}`}
          tabIndex={0}
          hidden={id !== activeTab}
        >
          <h2>{heading}</h2>
          {children[id]}
        </section>
      ))}
    </>
  );
}
