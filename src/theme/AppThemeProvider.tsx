import { ThemeProvider, type PaletteMode } from "@mui/material/styles";
import { useMemo, useState } from "react";
import { getTheme } from "./theme";
import CssBaseline from "@mui/material/CssBaseline";

type AppThemeProps = {
  children: React.ReactNode;
};
export const AppThemeProvider = ({ children }: AppThemeProps) => {
    // TEMPORARY: local state. Later replace with useSelector(state => state.ui.themeMode)

    const [mode] = useState<PaletteMode>("dark");
    //useMemo stops the theme being rebuilt on every render. If it were rebuilt each time, every MUI component would re-render.
  const theme = useMemo(() => getTheme(mode), [mode]);
  return (
    <ThemeProvider theme={theme}>
      {" "}
      {/* CssBaseline gives you a consistent CSS reset, and the body background follows the theme mode. */}
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};
