import React from "react";
import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Sidebar from "./components/Sidebar/Sidebar";

import CreatePDI from "./pages/CreatePDI/CreatePDI";
import PDIList from "./pages/PDIList/PDIList";
import ReassignPDI from "./pages/ReassignPDI/ReassignPDI";

function App() {

  return (

    <div
      style={{
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >

      {/* Navbar */}
      <Navbar />

      {/* Main Layout */}
      <div
        style={{
          display: "flex",
          flex: 1,
          overflow: "hidden",
        }}
      >

        {/* Sidebar */}
        <Sidebar />

        {/* Page Content */}
        <div
          style={{
            flex: 1,
            background: "#f5f6f8",
            overflowY: "auto",
            padding: "0",
          }}
        >

          <Routes>

            {/* Default Route */}
            <Route
              path="/"
              element={
                <Navigate to="/create-pdi" />
              }
            />

            {/* Create PDI Page */}
            <Route
              path="/create-pdi"
              element={<CreatePDI />}
            />

            {/* PDI List Page */}
            <Route
              path="/pdi-list"
              element={<PDIList />}
            />

            {/* Reassign PDI Page */}
            <Route
              path="/reassign-pdi"
              element={<ReassignPDI />}
            />

            {/* Fallback Route */}
            <Route
              path="*"
              element={
                <Navigate to="/create-pdi" />
              }
            />

          </Routes>

        </div>

      </div>

    </div>
  );
}

export default App;