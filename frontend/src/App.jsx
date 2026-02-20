import { Routes, Route, useNavigate } from "react-router-dom";
import {
  ClerkProvider,
  SignedIn,
  SignedOut,
  RedirectToSignIn,
} from "@clerk/clerk-react";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import Home from "./pages/Home";
import OrganizationGuard from "./components/OrganizationGuard.jsx"; // New

const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

export default function App() {
  const navigate = useNavigate();

  return (
    <ClerkProvider
      publishableKey={PUBLISHABLE_KEY}
      navigate={(to) => navigate(to)}
    >
      <div className="min-h-screen bg-gray-50">
        <SignedIn>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            {/* Wrap the dashboard with our Guard */}
            <Route
              path="/:slug"
              element={
                <OrganizationGuard>
                  <Dashboard />
                </OrganizationGuard>
              }
            />
          </Routes>
        </SignedIn>

        <SignedOut>
          <div className="flex flex-col items-center justify-center h-screen">
            <h1 className="text-3xl font-bold mb-4">Welcome to MultiBlog</h1>
            <RedirectToSignIn />
          </div>
        </SignedOut>
      </div>
    </ClerkProvider>
  );
}
