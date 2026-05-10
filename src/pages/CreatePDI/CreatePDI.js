
// import React, { useState, useEffect, useCallback } from "react";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";
// import "./CreatePDI.css";

// const CreatePDI = () => {
//   const [machine, setMachine] = useState("");
//   const [assignee, setAssignee] = useState("");

//   const [machines, setMachines] = useState([]);
//   const [users, setUsers] = useState([]);

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const navigate = useNavigate();

//   const token = localStorage.getItem("token");

//   // 🔥 FETCH MACHINES (FIXED with useCallback)
//   const fetchMachines = useCallback(async () => {
//     try {
//       const res = await axios.get(
//         "https://keestrack-demo.duckdns.org/api/v1/machines/get-machines",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setMachines(res.data?.data || []);
//     } catch (err) {
//       console.log(err);
//       setError("Failed to load machines");
//     }
//   }, [token]);

//   // 🔥 FETCH USERS / ROLES (FIXED)
//   const fetchUsers = useCallback(async () => {
//     try {
//       const res = await axios.get(
//         "https://keestrack-demo.duckdns.org/api/v1/users-roles/user-get-roles",
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       setUsers(Object.values(res.data?.data || {}));
//     } catch (err) {
//       console.log(err);
//       setError("Failed to load users");
//     }
//   }, [token]);

//   // 🔥 useEffect FIXED
//   useEffect(() => {
//     fetchMachines();
//     fetchUsers();
//   }, [fetchMachines, fetchUsers]);

//   // 🔥 SUBMIT PDI
//   const handleSubmit = async () => {
//     if (!machine || !assignee) {
//       alert("Please fill all fields");
//       return;
//     }

//     try {
//       setLoading(true);

//       const res = await axios.post(
//         "https://keestrack-demo.duckdns.org/api/v1/pdi/create-pdi",
//         {
//           machineId: machine,
//           assigneeId: assignee,
//         },
//         {
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//         }
//       );

//       alert("PDI Created Successfully");

//       setMachine("");
//       setAssignee("");

//       console.log(res.data);

//     } catch (err) {
//       console.log(err.response?.data);
//       setError(err.response?.data?.message || "Error creating PDI");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="pdi-page">

//       <div className="breadcrumb">
//         Home / <span>Create PDI</span>
//       </div>

//       <div className="title-row">
//         <span className="back-icon" onClick={() => navigate(-1)}>←</span>
//         <h1>Create PDI</h1>
//       </div>

//       <div className="form-box">

//         {error && <p className="error">{error}</p>}

//         {/* MACHINE */}
//         <label>Machine</label>
//         <select
//           className="input"
//           value={machine}
//           onChange={(e) => setMachine(e.target.value)}
//         >
//           <option value="">Select Machine</option>
//           {machines.map((m, i) => (
//             <option key={i} value={m.id}>
//               {m.name}
//             </option>
//           ))}
//         </select>

//         {/* ASSIGNEE */}
//         <label>Assignee</label>
//         <select
//           className="input"
//           value={assignee}
//           onChange={(e) => setAssignee(e.target.value)}
//         >
//           <option value="">Select Assignee</option>
//           {users.map((u, i) => (
//             <option key={i} value={u.user_role_id}>
//               {u.user_role}
//             </option>
//           ))}
//         </select>

//         {/* BUTTON */}
//         <div className="btn-wrapper">
//           <button
//             className="btn"
//             onClick={handleSubmit}
//             disabled={loading}
//           >
//             {loading ? "Creating..." : "Create PDI"}
//           </button>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default CreatePDI;

import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { dummyMachines, dummyUsers } from "../../data/dummyData";
import "./CreatePDI.css";

const CreatePDI = () => {

  const [machine, setMachine] = useState("");
  const [assignee, setAssignee] = useState("");

  const [machines, setMachines] = useState([]);
  const [users, setUsers] = useState([]);

  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    setMachines(dummyMachines);
    setUsers(dummyUsers);
  }, []);

  const handleSubmit = () => {

    if (!machine || !assignee) {
      alert("Please fill all fields");
      return;
    }

    setLoading(true);

    setTimeout(() => {

      const selectedMachine = machines.find(
        (m) => String(m.id) === String(machine)
      );

      const selectedUser = users.find(
        (u) => String(u.user_role_id) === String(assignee)
      );

      if (!selectedMachine || !selectedUser) {
        alert("Invalid selection");
        setLoading(false);
        return;
      }

      
      const newPDI = {
        id: Date.now(),

        machineName: selectedMachine.name,
        machineImage: selectedMachine.image,
        serialNo: selectedMachine.serialNo,

        assignee: {
          id: selectedUser.user_role_id,
          name: selectedUser.user_role,
          email: selectedUser.email,
          status: "Available"
        },

        status: "Assigned",
        createdAt: new Date().toISOString()
      };

      const existing =
        JSON.parse(localStorage.getItem("pdiList")) || [];

      existing.unshift(newPDI);

      localStorage.setItem(
        "pdiList",
        JSON.stringify(existing)
      );

      setLoading(false);

      setMachine("");
      setAssignee("");

      navigate("/pdi-list", { replace: true });

    }, 800);
  };

  return (

    <div className="pdi-page">

      <h1>Create PDI</h1>

      {/* MACHINE */}
      <label>Machine</label>
      <select
        className="input"
        value={machine}
        onChange={(e) => setMachine(e.target.value)}
      >
        <option value="">Select Machine</option>

        {machines.map((m) => (
          <option key={m.id} value={m.id}>
            {m.name}
          </option>
        ))}
      </select>

      {/* ASSIGNEE */}
      <label>Assign To</label>
      <select
        className="input"
        value={assignee}
        onChange={(e) => setAssignee(e.target.value)}
      >
        <option value="">Select User</option>

        {users.map((u) => (
          <option key={u.user_role_id} value={u.user_role_id}>
            {u.user_role}
          </option>
        ))}
      </select>

      {/* BUTTON */}
      <div className="btn-wrapper">
        <button
          className="btn"
          onClick={handleSubmit}
          disabled={loading}
        >
          {loading ? "Creating..." : "Create PDI"}
        </button>
      </div>

    </div>
  );
};

export default CreatePDI;