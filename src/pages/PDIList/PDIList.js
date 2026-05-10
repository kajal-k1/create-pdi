
import React, { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./PDIList.css";

const PDIList = () => {

  const navigate = useNavigate();
  const location = useLocation();

  const [pdiList, setPdiList] = useState([]);

  // FILTERS
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [dateFilter, setDateFilter] = useState("");

  const [customRange, setCustomRange] = useState({
    from: "",
    to: ""
  });

  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  // =========================
  // LOAD DATA FROM LOCALSTORAGE
  // =========================
  useEffect(() => {

    const storedPDIs =
      JSON.parse(localStorage.getItem("pdiList")) || [];

    const formattedPDIs = storedPDIs.map((item) => {

      const date = item.createdAt
        ? new Date(item.createdAt)
        : new Date();

      const formattedDate = date.toLocaleString("en-IN", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true
      });

      const name = item.assigneeName || item.assignee?.name || "";

      const initials = name
        ? name.split(" ").map((w) => w[0]).join("").toUpperCase()
        : "NA";

      return {
        ...item,
        formattedDate,
        assigneeName: name,
        initials
      };

    });

    setPdiList(formattedPDIs);

  }, [location]);

  // =========================
  // DATE HELPERS
  // =========================
  const isSameDay = (d1, d2) =>
    d1.getFullYear() === d2.getFullYear() &&
    d1.getMonth() === d2.getMonth() &&
    d1.getDate() === d2.getDate();

  const isInRange = (dateStr, filter) => {

    const itemDate = new Date(dateStr);
    const today = new Date();

    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    const last7 = new Date();
    last7.setDate(today.getDate() - 7);

    if (filter === "today") return isSameDay(itemDate, today);
    if (filter === "yesterday") return isSameDay(itemDate, yesterday);
    if (filter === "last7") return itemDate >= last7;

    if (filter === "custom") {

      const from = customRange.from ? new Date(customRange.from) : null;
      const to = customRange.to ? new Date(customRange.to) : null;

      if (from && itemDate < from) return false;
      if (to && itemDate > to) return false;

      return true;
    }

    return true;
  };

  // =========================
  // FILTER DATA
  // =========================
  const filteredList = pdiList.filter((item) => {

    const matchesSearch =
      item.machineName?.toLowerCase().includes(search.toLowerCase()) ||
      item.serialNo?.toLowerCase().includes(search.toLowerCase()) ||
      item.assigneeName?.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "" ||
      item.status?.toLowerCase() === statusFilter.toLowerCase();

    const matchesDate =
      dateFilter === "" ||
      isInRange(item.createdAt, dateFilter);

    return matchesSearch && matchesStatus && matchesDate;
  });

  // =========================
  // PAGINATION
  // =========================
  const totalPages = Math.ceil(filteredList.length / itemsPerPage);

  const currentItems = filteredList.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (

    <div className="pdi-list-page">

      <h1>Recent Inspections</h1>

      {/* SEARCH + CREATE */}
      <div className="top-controls">

        <div className="search-box">
          <span className="search-icon">⌕</span>

          <input
            type="text"
            placeholder="Search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>

        <button
          className="create-btn"
          onClick={() => navigate("/create-pdi")}
        >
          ⊕ Create New PDI
        </button>

      </div>

      {/* FILTERS */}
      <div className="filter-row">

        {/* STATUS */}
        <select
          className="filter-select"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">Status</option>
          <option value="Assigned">Assigned</option>
          <option value="Pending">Pending</option>
          <option value="Completed">Completed</option>
          <option value="In Progress">In Progress</option>
        </select>

        {/* DATE */}
        <select
          className="filter-select"
          value={dateFilter}
          onChange={(e) => {
            setDateFilter(e.target.value);
            setCurrentPage(1);
          }}
        >
          <option value="">Date</option>
          <option value="today">Today</option>
          <option value="yesterday">Yesterday</option>
          <option value="last7">Last 7 Days</option>
          <option value="custom">Custom Range</option>
        </select>

      </div>

      {/* CUSTOM DATE */}
      {dateFilter === "custom" && (

        <div className="custom-range">

          <input
            type="date"
            value={customRange.from}
            onChange={(e) =>
              setCustomRange({ ...customRange, from: e.target.value })
            }
          />

          <input
            type="date"
            value={customRange.to}
            onChange={(e) =>
              setCustomRange({ ...customRange, to: e.target.value })
            }
          />

        </div>

      )}

      {/* LIST */}
      {currentItems.length === 0 ? (

        <p>No PDI Found</p>

      ) : (

        currentItems.map((item) => (

          <div className="pdi-card" key={item.id}>

            {/* TOP */}
            <div className="top-row">

              <div className="machine-info">

                <img
                  src={item.machineImage}
                  className="machine-image"
                  alt=""
                />

                <div>
                  <h2>{item.machineName}</h2>
                  <p>{item.serialNo}</p>
                </div>

              </div>

              <span className="status">{item.status}</span>

            </div>

            <hr />

            {/* BOTTOM */}
            <div className="bottom-row">

              <div className="bottom-left">

                <p>{item.formattedDate}</p>

                <div className="user-row">

                  <div className="avatar">
                    {item.initials}
                  </div>

                  <span>
                    {item.assigneeName || "Not Assigned"}
                  </span>

                </div>

              </div>

              <span
                className="arrow"
                onClick={() =>
                  navigate("/reassign-pdi", { state: item })
                }
              >
                ›
              </span>

            </div>

          </div>

        ))

      )}

      {/* PAGINATION */}
      {totalPages > 1 && (

        <div className="pagination-wrapper">

          <div className="pagination">

            <button
              className="page-btn"
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(currentPage - 1)}
            >
              ‹
            </button>

            {[...Array(totalPages)].map((_, index) => {

              const page = index + 1;

              return (

                <button
                  key={page}
                  className={
                    currentPage === page
                      ? "page-number active"
                      : "page-number"
                  }
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>

              );

            })}

            <button
              className="page-btn"
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(currentPage + 1)}
            >
              ›
            </button>

          </div>

        </div>

      )}

    </div>

  );
};

export default PDIList;