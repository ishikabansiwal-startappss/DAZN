import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { QueryClientProvider } from "@tanstack/react-query";
import { Provider } from "react-redux";

import App from "./App";
import queryClient from "./queryClient";
import { store } from "./redux/store";
import { FavoritesProvider } from "./context/FavoritesContext";

import "./index.css";
 import SocketProvider from "./socket/SocketProvider";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={queryClient}>
        <Provider store={store}>
          <FavoritesProvider>
            <SocketProvider> 
            <App />
             </SocketProvider> 
          </FavoritesProvider>
        </Provider>
      </QueryClientProvider>
    </BrowserRouter>
  </React.StrictMode>
);