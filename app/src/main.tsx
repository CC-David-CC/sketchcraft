import { hosted } from "./webos-mode";
import { startAccount } from "./webos-account";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import { ErrorBoundary, staticT } from "./boundary";
import { ReadOnlyBanner } from "./readonlybanner";
// the brand's type, bundled (the app's security policy allows no web fonts)
import "@fontsource-variable/bricolage-grotesque/opsz.css";
import "@fontsource-variable/open-sans/index.css";
import "@fontsource/ibm-plex-mono/400.css";
import "@fontsource/ibm-plex-mono/500.css";
import "@fontsource/ibm-plex-mono/600.css";
import "./styles/main.scss";
import { onMobileApp } from "./engine";
import { applyUiSize, loadUiSize } from "./uiscale";
import { keepFocusedFieldInView } from "./keyboard";

// phones: the interface size the person chose, before the first layout (uiscale.ts)
if (onMobileApp) {
  applyUiSize(loadUiSize());
  keepFocusedFieldInView();
}

const root = createRoot(document.getElementById("root")!);
const render = () => root.render(
  <StrictMode>
    <ErrorBoundary
      fallback={() => (
        <div style={{ padding: 32, font: "15px system-ui, sans-serif" }}>
          <b>{staticT("main.problem")}</b>
          <p>{hosted?"Reopen the app. WebOS offers recovery when a local draft is available.":staticT("main.problemBody")}</p>
        </div>
      )}
    >
      <App />
      <ReadOnlyBanner />
    </ErrorBoundary>
  </StrictMode>
);

if (hosted) {
  startAccount().then(render).catch(error => root.render(<p role="alert">{String(error)}</p>));
} else render();
