import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [activePage, setActivePage] = useState("Dashboard");
  const [selectedReport, setSelectedReport] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [savedReports, setSavedReports] = useState(() => {
  const saved = localStorage.getItem("nawiReports");
  return saved ? JSON.parse(saved) : [];
});
useEffect(() => {
  localStorage.setItem("nawiReports", JSON.stringify(savedReports));
}, [savedReports]);
  const [formData, setFormData] = useState({
    instrumentName: "",
    manufacturer: "",
    model: "",
    serialNumber: "",
    capacity: "",
    accuracyClass: "",
    testDate: "",
    laboratory: "",
    testerName: "",
  });

  const [conditions, setConditions] = useState({
    temperature: "",
    humidity: "",
    location: "",
    referenceWeights: "",
    remarks: "",
  });
  
  const [observations, setObservations] = useState([
  { testNo: 1, referenceWeight: "", observedReading: "" },
  { testNo: 2, referenceWeight: "", observedReading: "" },
  { testNo: 3, referenceWeight: "", observedReading: "" },
]);const handleObservationChange = (index, field, value) => {
  setObservations((prev) =>
    prev.map((item, i) =>
      i === index
        ? { ...item, [field]: value }
        : item
    )
  );
};
const allTestsPassed =
  observations.every((obs) => {
    if (obs.referenceWeight === "" || obs.observedReading === "") {
      return false;
    }

    const error =
      Number(obs.observedReading) - Number(obs.referenceWeight);

    return Math.abs(error) <= 0.005;
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleConditionChange = (e) => {
    setConditions({
      ...conditions,
      [e.target.name]: e.target.value,
    });
  };

  

  function handleInstrumentSubmit(e) {
  e.preventDefault();
  setActivePage("Test Conditions");
}

const handleConditionsSubmit = (e) => {
  e.preventDefault();
  setActivePage("Test Observations");
};

if (!isLoggedIn) {
  return (
    <div className="login-page">
      <div className="login-card">
        <h1>NAWI</h1>
        <p>Test Report Management System</p>

        <input
          type="text"
          placeholder="Username"
          id="loginUsername"
        />

        <input
          type="password"
          placeholder="Password"
          id="loginPassword"
        />

        <button
          className="primary-btn"
          onClick={() => {
            const username =
              document.getElementById("loginUsername").value;
            const password =
              document.getElementById("loginPassword").value;

            if (username === "admin" && password === "admin123") {
              setIsLoggedIn(true);
            } else {
              alert("Invalid username or password");
            }
          }}
        >
          Login →
        </button>

        <small>Demo: admin / admin123</small>
      </div>
    </div>
  );
}

return (
  <div className="app">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">
          <h2>NAWI</h2>
          <p>Test Report System</p>
        </div>

        <nav>
          <button
            className={activePage === "Dashboard" ? "active" : ""}
            onClick={() => setActivePage("Dashboard")}
          >
            📊 Dashboard
          </button>

          <button
            className={activePage === "New Test" ? "active" : ""}
            onClick={() => setActivePage("New Test")}
          >
            ➕ New Test
          </button>

          <button
            className={activePage === "Test History" ? "active" : ""}
            onClick={() => setActivePage("Test History")}
          >
            📋 Test History
          </button>
          <button
  className={activePage === "Reports" ? "active" : ""}
  onClick={() => setActivePage("Reports")}
>
  📄 Reports
</button>

        <button
  className={activePage === "Settings" ? "active" : ""}
  onClick={() => setActivePage("Settings")}
>
  ⚙️ Settings
</button>

<button onClick={() => setIsLoggedIn(false)}>
  🚪 Logout
</button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        {/* DASHBOARD */}
        {activePage === "Dashboard" && (
          <>
            <div className="topbar">
              <div>
                <h1>Dashboard</h1>
                <p>NAWI Test Report Management System</p>
              </div>

              <button
                className="primary-btn"
                onClick={() => setActivePage("New Test")}
              >
                + New Test
              </button>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <span>Total Tests</span>
               <strong>{savedReports.length}</strong>
              </div>

              <div className="stat-card">
                <span>Passed</span>
                <strong>
  {savedReports.filter((report) => report.status === "PASS").length}
</strong>
              </div>

              <div className="stat-card">
                <span>Failed</span>
                <strong>
  {savedReports.filter((report) => report.status === "FAIL").length}
</strong>
              </div>

              <div className="stat-card">
                <span>Pending</span>
                <strong>
  {savedReports.filter((report) => report.status === "PENDING").length}
</strong>
              </div>
            </div>

            <section className="card">
              <div className="section-header">
                <h2>Recent Tests</h2>

                <button onClick={() => setActivePage("Test History")}>
                  View All
                </button>
              </div>

              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Test ID</th>
                      <th>Instrument</th>
                      <th>Manufacturer</th>
                      <th>Date</th>
                      <th>Status</th>
                    </tr>
                  </thead>

                  <tbody>
  {savedReports.length === 0 ? (
    <tr>
      <td colSpan="5" style={{ textAlign: "center", padding: "30px" }}>
        No tests recorded yet.
      </td>
    </tr>
  ) : (
    savedReports.slice().reverse().map((report) => (
      <tr key={report.id}>
        <td>{report.id}</td>

        <td>{report.instrument}</td>

        <td>—</td>

        <td>{report.date}</td>

        <td>
          <span
            className={
              report.status === "PASS"
                ? "status passed"
                : "status failed"
            }
          >
            {report.status}
          </span>
        </td>
      </tr>
    ))
  )}
</tbody>
                </table>
              </div>
            </section>

            <section className="info-card">
              <h2>OIML R-76 Compliance</h2>
              <p>
                This system is designed to support testing and reporting
                requirements for Non-Automatic Weighing Instruments according
                to OIML Recommendation R-76.
              </p>
            </section>
          </>
        )}

        {/* INSTRUMENT INFORMATION */}
        {activePage === "New Test" && (
          <>
            <div className="topbar">
              <div>
                <h1>New Test</h1>
                <p>Enter Non-Automatic Weighing Instrument details</p>
              </div>

              <button
                className="secondary-btn"
                onClick={() => setActivePage("Dashboard")}
              >
                ← Back
              </button>
            </div>

            <section className="form-card">
              <div className="form-title">
                <h2>Instrument Information</h2>
                <p>
                  Enter the basic details of the weighing instrument.
                </p>
              </div>

              <form onSubmit={handleInstrumentSubmit}>
                <div className="form-grid">

                  <div className="form-group">
                    <label>Instrument Name</label>
                    <input
                      type="text"
                      name="instrumentName"
                      value={formData.instrumentName}
                      onChange={handleChange}
                      placeholder="Electronic Weighing Scale"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Manufacturer</label>
                    <input
                      type="text"
                      name="manufacturer"
                      value={formData.manufacturer}
                      onChange={handleChange}
                      placeholder="ABC Instruments"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Model</label>
                    <input
                      type="text"
                      name="model"
                      value={formData.model}
                      onChange={handleChange}
                      placeholder="ABC-30"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Serial Number</label>
                    <input
                      type="text"
                      name="serialNumber"
                      value={formData.serialNumber}
                      onChange={handleChange}
                      placeholder="NAWI-2026-001"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Maximum Capacity</label>
                    <input
                      type="text"
                      name="capacity"
                      value={formData.capacity}
                      onChange={handleChange}
                      placeholder="30 kg"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Accuracy / Class</label>
                    <input
                      type="text"
                      name="accuracyClass"
                      value={formData.accuracyClass}
                      onChange={handleChange}
                      placeholder="Class III"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Test Date</label>
                    <input
                      type="date"
                      name="testDate"
                      value={formData.testDate}
                      onChange={handleChange}
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Laboratory</label>
                    <input
                      type="text"
                      name="laboratory"
                      value={formData.laboratory}
                      onChange={handleChange}
                      placeholder="NAWI Testing Laboratory"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Tester Name</label>
                    <input
                      type="text"
                      name="testerName"
                      value={formData.testerName}
                      onChange={handleChange}
                      placeholder="Test Officer"
                      required
                    />
                  </div>

                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => setActivePage("Dashboard")}
                  >
                    Cancel
                  </button>

                  <button type="submit" className="primary-btn">
                    Save & Continue →
                  </button>
                </div>
              </form>
            </section>
          </>
        )}

        {/* TEST CONDITIONS */}
        {activePage === "Test Conditions" && (
          <>
            <div className="topbar">
              <div>
                <h1>Test Conditions</h1>
                <p>Enter environmental and testing conditions</p>
              </div>

              <button
                className="secondary-btn"
                onClick={() => setActivePage("New Test")}
              >
                ← Back
              </button>
            </div>

            <section className="form-card new-test-page test-debug">
              <div className="form-title">
                <h2>Laboratory Conditions</h2>
                <p>
                  Record the conditions under which the instrument is being
                  tested.
                </p>
              </div>

              <form onSubmit={handleConditionsSubmit}>

                <div className="form-grid">

                  <div className="form-group">
                    <label>Temperature</label>
                    <input
                      type="text"
                      name="temperature"
                      value={conditions.temperature}
                      onChange={handleConditionChange}
                      placeholder="e.g. 23 °C"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Humidity</label>
                    <input
                      type="text"
                      name="humidity"
                      value={conditions.humidity}
                      onChange={handleConditionChange}
                      placeholder="e.g. 50 % RH"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Test Location</label>
                    <input
                      type="text"
                      name="location"
                      value={conditions.location}
                      onChange={handleConditionChange}
                      placeholder="Testing Laboratory"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label>Reference Weights Used</label>
                    <input
                      type="text"
                      name="referenceWeights"
                      value={conditions.referenceWeights}
                      onChange={handleConditionChange}
                      placeholder="e.g. 5 kg, 10 kg, 20 kg"
                      required
                    />
                  </div>

                  <div className="form-group full-width">
                    <label>Remarks</label>
                    <textarea
                      name="remarks"
                      value={conditions.remarks}
                      onChange={handleConditionChange}
                      placeholder="Enter any additional observations or remarks..."
                      rows="5"
                    ></textarea>
                  </div>

                </div>

                <div className="form-actions">
                  <button
                    type="button"
                    className="secondary-btn"
                    onClick={() => setActivePage("New Test")}
                  >
                    ← Previous
                  </button>

                  <button type="submit" className="primary-btn">
                    Save & Continue →
                  </button>
                </div>

              </form>
            </section>
          </>
        )}
{/* TEST OBSERVATIONS */}
{activePage === "Test Observations" && (
  <>
    <div className="topbar">
      <div>
        <h1>Test Observations</h1>
        <p>Enter weighing test observations and instrument readings</p>
      </div>

      <button
        className="secondary-btn"
        onClick={() => setActivePage("Test Conditions")}
      >
        ← Back
      </button>
    </div>

   <section className="form-card new-test-page">
      <div className="form-title">
        <h2>Weighing Test Observations</h2>
        <p>Record the reference weight and observed instrument reading.</p>
      </div>

      <div className="observation-table">
        <div className="observation-header">
          <span>Test No.</span>
          <span>Reference Weight (kg)</span>
          <span>Observed Reading (kg)</span>
          <span>Error (kg)</span>
        </div>

        <div className="observation-row">
          <span>1</span>
         <input
  type="number"
  placeholder="e.g. 5"
  step="0.001"
  value={observations[0].referenceWeight}
  onChange={(e) =>
    handleObservationChange(0, "referenceWeight", e.target.value)
  }
/>
          <input
  type="number"
  placeholder="e.g. 5.002"
  step="0.001"
  value={observations[0].observedReading}
  onChange={(e) =>
    handleObservationChange(0, "observedReading", e.target.value)
  }
/>
          <input
  type="text"
  value={
    observations[0].referenceWeight !== "" &&
    observations[0].observedReading !== ""
      ? (
          Number(observations[0].observedReading) -
          Number(observations[0].referenceWeight)
        ).toFixed(3)
      : ""
  }
  placeholder="Auto"
  readOnly
/> 
        </div>

        <div className="observation-row">
          <span>2</span>
          <input
  type="number"
  placeholder="e.g. 10"
  step="0.001"
  value={observations[1].referenceWeight}
  onChange={(e) =>
    handleObservationChange(1, "referenceWeight", e.target.value)
  }
/>
          <input
  type="number"
  placeholder="e.g. 10.001"
  step="0.001"
  value={observations[1].observedReading}
  onChange={(e) =>
    handleObservationChange(1, "observedReading", e.target.value)
  }
/>
          <input
  type="text"
  value={
    observations[1].referenceWeight !== "" &&
    observations[1].observedReading !== ""
      ? (
          Number(observations[1].observedReading) -
          Number(observations[1].referenceWeight)
        ).toFixed(3)
      : ""
  }
  placeholder="Auto"
  readOnly
/>
        </div>

        <div className="observation-row">
          <span>3</span>
          <input
  type="number"
  placeholder="e.g. 20"
  step="0.001"
  value={observations[2].referenceWeight}
  onChange={(e) =>
    handleObservationChange(2, "referenceWeight", e.target.value)
  }
/>
          <input
  type="number"
  placeholder="e.g. 20.003"
  step="0.001"
  value={observations[2].observedReading}
  onChange={(e) =>
    handleObservationChange(2, "observedReading", e.target.value)
  }
/>
          <input
  type="text"
  value={
    observations[2].referenceWeight !== "" &&
    observations[2].observedReading !== ""
      ? (
          Number(observations[2].observedReading) -
          Number(observations[2].referenceWeight)
        ).toFixed(3)
      : ""
  }
  placeholder="Auto"
  readOnly
/>
        </div>
      </div>

      <div className="form-group full-width">
        <label>Additional Remarks</label>
        <textarea
          placeholder="Enter any additional observations or test remarks..."
          rows="4"
        ></textarea>
      </div>

      <div className="form-actions">
        <button
          type="button"
          className="secondary-btn"
          onClick={() => setActivePage("Test Conditions")}
        >
          ← Previous
        </button>

        <button
          type="button"
          className="primary-btn"
          onClick={() => setActivePage("Test Result")}
        >
          Save & Continue →
        </button>
      </div>
    </section>
  </>
)}{/* TEST RESULT */}
{activePage === "Test Result" && (
  <>
    <div className="topbar">
      <div>
        <h1>Test Result</h1>
        <p>OIML R-76 Compliance Result</p>
      </div>
    </div>

    <section className="result-card">

      {/* RESULT HEADER */}
      <div className="result-card-header">
        <div>
          <span className="result-label">FINAL TEST EVALUATION</span>
          <h2>Weighing Instrument Test Result</h2>
          <p>
            Evaluation based on the recorded weighing observations.
          </p>
        </div>

        <div
          className={
            allTestsPassed
              ? "result-status-large pass"
              : "result-status-large fail"
          }
        >
          <span className="result-status-icon">
            {allTestsPassed ? "✓" : "✕"}
          </span>

          <div>
            <small>OVERALL STATUS</small>
            <strong>{allTestsPassed ? "PASS" : "FAIL"}</strong>
          </div>
        </div>
      </div>

      {/* SUMMARY */}
      <div className="result-message">
        <div className="result-message-icon">
          {allTestsPassed ? "✓" : "!"}
        </div>

        <div>
          <strong>
            {allTestsPassed
              ? "Test requirements satisfied"
              : "Test requirements not satisfied"}
          </strong>

          <p>
            {allTestsPassed
              ? "The instrument has successfully passed the recorded test observations."
              : "The instrument has failed one or more recorded test observations."}
          </p>
        </div>
      </div>

      {/* TEST STATISTICS */}
      <div className="result-stats">

        <div className="result-stat">
          <span className="result-stat-icon">01</span>
          <div>
            <small>TOTAL TESTS</small>
            <strong>{observations.length}</strong>
          </div>
        </div>

        <div className="result-stat">
          <span className="result-stat-icon">✓</span>
          <div>
            <small>COMPLETED TESTS</small>
            <strong>
              {
                observations.filter(
                  (obs) =>
                    obs.referenceWeight !== "" &&
                    obs.observedReading !== ""
                ).length
              }
            </strong>
          </div>
        </div>

        <div className="result-stat">
          <span className="result-stat-icon">R76</span>
          <div>
            <small>STANDARD</small>
            <strong>OIML R-76</strong>
          </div>
        </div>

      </div>

      {/* OBSERVATION OVERVIEW */}
      <div className="result-overview">
        <div className="result-overview-title">
          <div>
            <h3>Observation Overview</h3>
            <p>Recorded weighing test performance</p>
          </div>

          <span className={allTestsPassed ? "mini-pass" : "mini-fail"}>
            {allTestsPassed ? "PASS" : "FAIL"}
          </span>
        </div>

        <div className="result-observation-list">
          {observations.map((obs) => {
            const completed =
              obs.referenceWeight !== "" &&
              obs.observedReading !== "";

            const error = completed
              ? (
                  Number(obs.observedReading) -
                  Number(obs.referenceWeight)
                ).toFixed(3)
              : "-";

            const passed =
              completed &&
              Math.abs(
                Number(obs.observedReading) -
                Number(obs.referenceWeight)
              ) <= 0.005;

            return (
              <div className="result-observation-row" key={obs.testNo}>
                <span className="observation-number">
                  {String(obs.testNo).padStart(2, "0")}
                </span>

                <div>
                  <small>REFERENCE</small>
                  <strong>
                    {completed ? `${obs.referenceWeight} kg` : "-"}
                  </strong>
                </div>

                <div>
                  <small>OBSERVED</small>
                  <strong>
                    {completed ? `${obs.observedReading} kg` : "-"}
                  </strong>
                </div>

                <div>
                  <small>ERROR</small>
                  <strong>{completed ? `${error} kg` : "-"}</strong>
                </div>

                <span
                  className={
                    passed
                      ? "observation-status pass"
                      : completed
                      ? "observation-status fail"
                      : "observation-status pending"
                  }
                >
                  {passed
                    ? "PASS"
                    : completed
                    ? "FAIL"
                    : "PENDING"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* ACTIONS */}
      <div className="result-actions">

        <button
          className="secondary-btn"
          onClick={() => setActivePage("Test Observations")}
        >
          ← Previous
        </button>

        <button
          className="primary-btn"
          onClick={() => setActivePage("Generated Report")}
        >
          Generate Report →
        </button>

      </div>

    </section>
  </>
)}
{activePage === "Report Details" && selectedReport && (
  <section className="page-section">
    <div className="topbar">
      <div>
        <h1>Report Details</h1>
        <p>Saved NAWI Test Report</p>
      </div>

      <button
        className="secondary-btn"
        onClick={() => setActivePage("Test History")}
      >
        ← Back to History
      </button>
    </div>

    <section className="card report-card">
      <div className="report-header">
        <h2>NAWI TEST REPORT</h2>
        <p>Non-Automatic Weighing Instrument</p>
        <span>OIML R-76</span>
      </div>

      <div className="report-section">
        <h3>Instrument Details</h3>

        <div className="report-grid">
          <div><strong>Instrument:</strong> {selectedReport.formData.instrumentName}</div>
          <div><strong>Manufacturer:</strong> {selectedReport.formData.manufacturer}</div>
          <div><strong>Model:</strong> {selectedReport.formData.model}</div>
          <div><strong>Serial Number:</strong> {selectedReport.formData.serialNumber}</div>
          <div><strong>Capacity:</strong> {selectedReport.formData.capacity}</div>
          <div><strong>Accuracy Class:</strong> {selectedReport.formData.accuracyClass}</div>
          <div><strong>Laboratory:</strong> {selectedReport.formData.laboratory}</div>
          <div><strong>Tester:</strong> {selectedReport.formData.testerName}</div>
          <div><strong>Test Date:</strong> {selectedReport.formData.testDate}</div>
        </div>
      </div>

      <div className="report-section">
        <h3>Test Conditions</h3>

        <div className="report-grid">
          <div><strong>Temperature:</strong> {selectedReport.conditions.temperature}</div>
          <div><strong>Humidity:</strong> {selectedReport.conditions.humidity}</div>
          <div><strong>Location:</strong> {selectedReport.conditions.location}</div>
          <div><strong>Reference Weights:</strong> {selectedReport.conditions.referenceWeights}</div>
          <div><strong>Remarks:</strong> {selectedReport.conditions.remarks || "-"}</div>
        </div>
      </div>

      <div className="report-section">
        <h3>Test Observations</h3>

        <table className="report-table">
          <thead>
            <tr>
              <th>Test No.</th>
              <th>Reference Weight (kg)</th>
              <th>Observed Reading (kg)</th>
              <th>Error (kg)</th>
            </tr>
          </thead>

          <tbody>
            {selectedReport.observations.map((obs) => (
              <tr key={obs.testNo}>
                <td>{obs.testNo}</td>
                <td>{obs.referenceWeight || "-"}</td>
                <td>{obs.observedReading || "-"}</td>
                <td>
                  {obs.referenceWeight !== "" &&
                  obs.observedReading !== ""
                    ? (
                        Number(obs.observedReading) -
                        Number(obs.referenceWeight)
                      ).toFixed(3)
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="report-result">
        <h3>Final Result</h3>

        <div
          className={
            selectedReport.status === "PASS"
              ? "pass-badge"
              : "fail-badge"
          }
        >
          {selectedReport.status === "PASS" ? "✓ PASS" : "✗ FAIL"}
        </div>
      </div>

      <div className="report-footer">
        <p><strong>Report ID:</strong> {selectedReport.id}</p>
        <p><strong>Report Status:</strong> Completed</p>
        <p><strong>Generated By:</strong> ScaleNexus</p>
        <p><strong>Standard:</strong> OIML R-76</p>
      </div>
    </section>
  </section>
)}
  {activePage === "Generated Report" && (
  <section className="page-section">
    <div className="topbar">
      <div>
        <h1>Generated Report</h1>
        <p>OIML R-76 Test Report</p>
      </div>
      <button
        className="secondary-btn"
        onClick={() => setActivePage("Test Result")}
      >
        ← Back
      </button>
    </div>

    <section className="card report-card">
      <div className="report-header">
        <h2>NAWI TEST REPORT</h2>
        <p>Non-Automatic Weighing Instrument</p>
        <span>OIML R-76</span>
      </div>

      <div className="report-section">
        <h3>Instrument Details</h3>

        <div className="report-grid">
          <div><strong>Instrument:</strong> {formData.instrumentName || "Electronic Weighing Scale"}</div>
          <div><strong>Manufacturer:</strong> {formData.manufacturer || "Demo Manufacturer"}</div>
          <div><strong>Model:</strong> {formData.model || "NAWI-100"}</div>
          <div><strong>Serial Number:</strong> {formData.serialNumber || "SN-001"}</div>
          <div><strong>Capacity:</strong> {formData.capacity || "100 kg"}</div>
          <div><strong>Accuracy Class:</strong> {formData.accuracyClass || "III"}</div>
          <div><strong>Laboratory:</strong> {formData.laboratory || "Testing Laboratory"}</div>
          <div><strong>Tester:</strong> {formData.testerName || "Test Engineer"}</div>
        </div>
      </div>

      <div className="report-section">
        <h3>Test Observations</h3>

        <table className="report-table">
          <thead>
            <tr>
              <th>Test No.</th>
              <th>Reference Weight (kg)</th>
              <th>Observed Reading (kg)</th>
              <th>Error (kg)</th>
            </tr>
          </thead>

          <tbody>
            {observations.map((obs, index) => (
              <tr key={index}>
                <td>{obs.testNo}</td>
                <td>{obs.referenceWeight || "-"}</td>
                <td>{obs.observedReading || "-"}</td>
                <td>
                  {obs.referenceWeight !== "" && obs.observedReading !== ""
                    ? (
                        Number(obs.observedReading) -
                        Number(obs.referenceWeight)
                      ).toFixed(3)
                    : "-"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="report-result">
        <h3>Final Result</h3>
       <div className={allTestsPassed ? "pass-badge" : "fail-badge"}>
  {allTestsPassed ? "✓ PASS" : "✗ FAIL"}
</div>
        <p>{allTestsPassed
  ? "The instrument has successfully passed the recorded test observations."
  : "The instrument has failed the recorded test observations."}</p>
      </div>

      <div className="report-footer">
        <p><strong>Report Status:</strong> Completed</p>
        <p><strong>Generated By:</strong> ScaleNexus</p>
        <p><strong>Standard:</strong> OIML R-76</p>
      </div>

      <div className="form-actions">
        <button
          className="secondary-btn"
          onClick={() => setActivePage("Dashboard")}
        >
          ← Dashboard
        </button>

        <button
          className="primary-btn"
         onClick={() => {
  const newReport = {
    id: `NAWI-${Date.now()}`,
    instrument: formData.instrumentName || "Electronic Weighing Scale",
    date: formData.testDate || new Date().toLocaleDateString(),
    status: allTestsPassed ? "PASS" : "FAIL",
    formData: { ...formData },
    conditions: { ...conditions },
    observations: [...observations],
  };

  setSavedReports((prev) => [...prev, newReport]);
  setSelectedReport(newReport);

  alert("Report saved successfully!");
}}
        >
          Save Report ✓
        </button>
        <button
  className="primary-btn"
  onClick={() => window.print()}
>
  🖨️ Generate PDF
</button>
      </div>
    </section>
  </section>
  )}


        {activePage !== "Dashboard" &&
          activePage !== "New Test" &&
          activePage !== "Test Conditions" && 
          activePage !== "Test Observations" &&
          activePage !== "Generated Report" &&
          activePage !== "Report Details" &&
activePage !== "Test Result" && (
            <>
              <div className="topbar">
                <div>
                  <h1>{activePage}</h1>
                  <p>NAWI Test Report Management System</p>
                </div>
              </div>

              <section className="card coming-soon">
 {activePage === "Settings" ? (
  <>
    <h2>Settings</h2>

    <div className="settings-box">
      <h3>Application Settings</h3>
      <p>NAWI Test Report Management System</p>

      <div className="setting-item">
        <strong>System Status</strong>
        <span>● Active</span>
      </div>

      <div className="setting-item">
        <strong>Data Storage</strong>
        <span>Local Storage</span>
      </div>

      <div className="setting-item">
        <strong>Report Format</strong>
        <span>PDF</span>
      </div>

      <div className="setting-item">
        <strong>Application Version</strong>
        <span>v1.0 Prototype</span>
      </div>
    </div>
  </>
) : activePage === "Reports" ? (
  <>
    <h2>Generated Reports</h2>
    <input
  type="text"
  placeholder="Search reports..."
  value={searchTerm}
  onChange={(e) => setSearchTerm(e.target.value)}
  className="search-input"
/>
    

   {savedReports.filter((report) =>
  report.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
  report.instrument.toLowerCase().includes(searchTerm.toLowerCase())
).length === 0 ? (
      <p>No generated reports yet.</p>
    ) : (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Report ID</th>
              <th>Instrument</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

         <tbody>
  {savedReports
  .filter((report) =>
    report.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
    report.instrument.toLowerCase().includes(searchTerm.toLowerCase())
  )
  .map((report) => (
    <tr key={report.id}>
      <td>{report.id}</td>
      <td>{report.instrument}</td>
      <td>{report.date}</td>
      <td>
        <span className={`status ${report.status.toLowerCase()}`}>
          {report.status}
        </span>
      </td>

      <td>
        <button
          className="secondary-btn"
          onClick={() => {
            setSelectedReport(report);
            setActivePage("Report Details");
          }}
        >
          View
        </button>

        <button
          className="danger-btn"
          onClick={() => {
            if (window.confirm("Delete this report?")) {
              setSavedReports((prev) =>
                prev.filter((item) => item.id !== report.id)
              );
            }
          }}
        >
          Delete
        </button>
      </td>
    </tr>
  ))}
</tbody>
        </table>
      </div>
    )}
  </>
) : (
  <>
    <h2>Test History</h2>
    {savedReports.length === 0 ? (
      <p>No saved reports yet.</p>
    ) : (
      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Test ID</th>
              <th>Instrument</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {savedReports.map((report) => (
              <tr
  key={report.id}
  onClick={() => {
    setSelectedReport(report);
    setActivePage("Report Details");
  }}
  style={{ cursor: "pointer" }}
>
                <td>{report.id}</td>
                <td>{report.instrument}</td>
                <td>{report.date}</td>
                <td>
                  <span
                    className={
                      report.status === "PASS"
                        ? "status passed"
                        : "status failed"
                    }
                  >
                    {report.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </>
)}

                <button
                  className="primary-btn"
                  onClick={() => setActivePage("Dashboard")}
                >
                  ← Back to Dashboard
                </button>
              </section>
            </>
          )}

      </main>
    </div>
  );
}

export default App;
