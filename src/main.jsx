import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import theme from "@/theme";
import { ThemeProvider } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { SnackbarProvider } from "notistack";

const queryClient = new QueryClient();

createRoot(document.getElementById("root")).render(
  <QueryClientProvider client={queryClient}>
    <ThemeProvider theme={theme}>
      <SnackbarProvider maxSnack={1} anchorOrigin={{ vertical: "top", horizontal: "left" }}>
        <StrictMode>
          <App />
        </StrictMode>
      </SnackbarProvider>
    </ThemeProvider>
  </QueryClientProvider>
);
