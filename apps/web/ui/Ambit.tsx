"use client";

import App from "./App";
import { QueryCoordinatorProvider } from "./context/QueryCoordinator";

export default function Ambit() {
  return (
    <QueryCoordinatorProvider>
      <App />
    </QueryCoordinatorProvider>
  );
}
