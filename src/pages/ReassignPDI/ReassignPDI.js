
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ChevronDown } from "lucide-react";
import "./ReassignPDI.css";

const ReassignPDI = () => {

  const location = useLocation();
  const navigate = useNavigate();

  const pdiData = location.state;

  const [assignee, setAssignee] = useState(
    pdiData?.assignee?.name || ""
  );

  const [showDropdown, setShowDropdown] = useState(false);

  const assigneeList = [
    { id: 1, name: "PDI", email: "pdi@demo.com", status: "Available" },
    { id: 2, name: "Sandeep DK", email: "sandeep@demo.com", status: "Available" },
    { id: 3, name: "Mohammad Abdullah", email: "abdullah@demo.com", status: "Available" },
    { id: 4, name: "Doe Doe", email: "doe@demo.com", status: "Available" },
  ];

  const getInitials = (name) =>
    name.split(" ").map(w => w[0]).join("").toUpperCase();

  const handleSave = () => {

    const stored = JSON.parse(localStorage.getItem("pdiList")) || [];

    const updated = stored.map((item) => {

      if (item.id === pdiData.id) {

        const selected = assigneeList.find(
          u => u.name === assignee
        );

        return {
          ...item,

          assignee: selected || item.assignee,

          status: item.status
        };
      }

      return item;
    });

    localStorage.setItem("pdiList", JSON.stringify(updated));

    alert("Reassigned Successfully");

    navigate("/pdi-list");
  };

  return (
    <div className="reassign-page">

      <button onClick={() => navigate(-1)}>←</button>

      <h1>Reassign PDI</h1>

      <label>Machine</label>
      <input value={pdiData?.machineName} readOnly />

      <label>Serial</label>
      <input value={pdiData?.serialNo} readOnly />

      <label>Reassign To</label>

      <div className="assignee-wrapper">

        <div
          className="assignee-input"
          onClick={() => setShowDropdown(!showDropdown)}
        >
          <span>{assignee || "Select User"}</span>
          <ChevronDown />
        </div>

        {showDropdown && (
          <div className="assignee-dropdown">

            {assigneeList.map((user) => (
              <div
                key={user.id}
                className="assignee-item"
                onClick={() => {
                  setAssignee(user.name);
                  setShowDropdown(false);
                }}
              >

                <div className="assignee-left">
                  <div className="avatar">
                    {getInitials(user.name)}
                  </div>

                  <div>
                    <h4>{user.name}</h4>
                    <p>{user.email}</p>
                  </div>
                </div>

                <div className="status">{user.status}</div>

              </div>
            ))}

          </div>
        )}

      </div>

      <button className="save-btn" onClick={handleSave}>
        Save
      </button>

    </div>
  );
};

export default ReassignPDI;