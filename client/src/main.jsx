import React, { useMemo, useState } from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import {
  ThemeProvider,
  CssBaseline,
} from "@mui/material";

import App from "./App";
import getTheme from "./theme";

export const ColorModeContext = React.createContext({
  toggleColorMode: () => {},
});

function Root() {
  const [mode, setMode] = useState(
    localStorage.getItem("theme") || "light"
  );

  const colorMode = useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prev) => {
          const next =
            prev === "light" ? "dark" : "light";

          localStorage.setItem("theme", next);

          return next;
        });
      },
    }),
    []
  );

  const theme = useMemo(
    () => getTheme(mode),
    [mode]
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>
        <CssBaseline />

        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ThemeProvider>
    </ColorModeContext.Provider>
  );
}

ReactDOM.createRoot(
  document.getElementById("root")
).render(<Root />);

