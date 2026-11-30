
import "@emotion/react";
import type { theme } from "./theme";

declare module "@emotion/react" {
  export interface Theme {
    colors: typeof theme.colors;
    spacing: typeof theme.spacing;
    radius: typeof theme.radius;
  }
}
