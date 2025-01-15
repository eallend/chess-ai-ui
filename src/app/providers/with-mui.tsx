import { MUI_THEME } from "@fluent.xyz/fluent-ui"
import { ThemeProvider } from "@mui/material/styles"

import "@fontsource/urbanist/400.css" // Specify weight
import "@fontsource/urbanist/400-italic.css" // Specify weight and style

// eslint-disable-next-line react/display-name
export const withMui = (component: () => React.ReactNode) => () => (
  <ThemeProvider theme={MUI_THEME}>{component()}</ThemeProvider>
)
