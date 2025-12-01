// client/src/components/AppToaster.jsx
import React from "react";
import { Toaster } from "react-hot-toast";

export default function AppToaster() {
  return <Toaster position="top-right" toastOptions={{ duration: 3000 }} />;
}
