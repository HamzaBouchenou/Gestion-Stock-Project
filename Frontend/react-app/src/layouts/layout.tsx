import React, { ReactNode } from "react"; // for React usage
import "../index.css";
import { Analytics } from "@vercel/analytics/react"

interface LayoutProps {
  children: ReactNode;
}

const RootLayout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="font-sans antialiased dark min-h-screen bg-gray-900 text-gray-100">
      {children}
      <Analytics />
    </div>
  );
};

export default RootLayout;

