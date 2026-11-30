import { t } from "../i18n";
import { mobileView, setMobileView, type MobileView } from "../layout";
import { leftPane } from "../panes";
import { Icon, type IconName } from "./Icon";

const TABS: { view: MobileView; icon: IconName; label: "tabMenu" | "tabNotes" | "tabEditor" }[] = [
  { view: "nav", icon: "folder", label: "tabMenu" },
  { view: "list", icon: "notes", label: "tabNotes" },
  { view: "editor", icon: "edit", label: "tabEditor" },
];

/** Bottom tab bar on phones: switch freely between menu (folders/tags), notes list and editor. */
export function MobileTabBar() {
  const current = mobileView.value;
  const hasNote = !!leftPane.value.noteId;
  return (
    <nav class="mobile-tabbar" aria-label="Notetion">
      {TABS.map((tab) => (
        <button
          key={tab.view}
          class={current === tab.view ? "tab active" : "tab"}
          aria-current={current === tab.view ? "page" : undefined}
          onClick={() => setMobileView(tab.view)}
        >
          <Icon name={tab.icon} size={22} />
          <span class="tab-label">{t(tab.label)}</span>
          {tab.view === "editor" && hasNote && current !== "editor" && <span class="tab-dot" aria-hidden="true" />}
        </button>
      ))}
    </nav>
  );
}
