import React, { useState, useEffect } from 'react';
import './index.css';

function App() {
  const [csvData, setCsvData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [showRemarks, setShowRemarks] = useState(false);
  const [remarks, setRemarks] = useState('');
  const [userDetails, setUserDetails] = useState([]);
  const [selectedCsvRows, setSelectedCsvRows] = useState([]);

  const itemsPerPage = 5;

  const columnsToDisplay = ['assessmentId', 'attemptId', 'question', 'answer', 'modelAnswer', 'aiResponse', 'score', 'comment'];

  useEffect(() => {
    fetch("http://199.188.207.96:8001/api/RunReport/GetReportDetails", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
    })
      .then((res) => res.json())
      .then((data) => {
        setUserDetails(data);
        console.log(data);
      })
      .catch((error) => {
        console.error("Error fetching data:", error);
      });
  }, []);

  const totalPages = Math.ceil(csvData.length / itemsPerPage);
  const paginatedData = csvData.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const totalUserPages = Math.ceil(userDetails.length / itemsPerPage);
  const paginatedUserData = userDetails.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const stripHtmlTags = (html) => {
    const tempDiv = document.createElement("div");
    tempDiv.innerHTML = html;
    return tempDiv.textContent || tempDiv.innerText || "";
  };

  const handleSubmit = async (row) => {
    try {
      // Prepare the payload based on a single row
     const payload = [
  {
    id: row.id,
    assessmentId: row.assessmentId,
    attemptId: row.attemptId,
    questionId: row.questionId,
    question: row.question,
    answer: row.answer,
    modelAnswer: row.modelAnswer
  }
];

      const response = await fetch('http://199.188.207.96:8001/api/InitiateAI/InitiateAI', {  // Replace with your actual API URL
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Failed to submit: ${response.status}`);
      }

      const result = await response.json();
      alert('Submitted successfully!');
      console.log('Submit result:', result);
      Referesh(row.attemptId);
    } catch (error) {
      console.error('Error submitting:', error);
      alert('Submission failed!');
    }
  };

  const handleView = async (row) => {
    try {
      let url = "";

      if (row.isProcessed) {
        url = `http://199.188.207.96:8001/api/AssessmentDetails/GetAllAssessmentResultAudits?attemptId=${row.attemptId}`;
      } else {
        url = `http://199.188.207.96:8001/api/RunReport/GetQuestionbyAttemptId?attemptId=${row.attemptId}`;
      }

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      console.log("API Response:", data);

      const cleanedData = data.map(item => {
        const cleanedItem = {};
        for (const key in item) {
          if (typeof item[key] === "string") {
            cleanedItem[key] = stripHtmlTags(item[key]);
          } else {
            cleanedItem[key] = item[key];
          }
        }
        return cleanedItem;
      });

      setCsvData(cleanedData);
      setSelectedCsvRows([]);
      setCurrentPage(1);

    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Failed to load details");
    }
  };
  const Referesh = async (attemptId) => {
    try {
      let url = "";

        url = `http://199.188.207.96:8001/api/AssessmentDetails/GetAllAssessmentResultAudits?attemptId=${attemptId}`;

      const res = await fetch(url);
      if (!res.ok) {
        throw new Error(`API error: ${res.status}`);
      }

      const data = await res.json();
      console.log("API Response:", data);

      const cleanedData = data.map(item => {
        const cleanedItem = {};
        for (const key in item) {
          if (typeof item[key] === "string") {
            cleanedItem[key] = stripHtmlTags(item[key]);
          } else {
            cleanedItem[key] = item[key];
          }
        }
        return cleanedItem;
      });

      setCsvData(cleanedData);
      setSelectedCsvRows([]);
      setCurrentPage(1);

    } catch (error) {
      console.error("Error fetching data:", error);
      alert("Failed to load details");
    }
  };
  const handleCsvRowSelect = (id, checked) => {
    if (checked) {
      setSelectedCsvRows(prev => [...prev, id]);
    } else {
      setSelectedCsvRows(prev => prev.filter(item => item !== id));
    }
  };

  const handleSelectAllCsv = (checked) => {
    if (checked) {
      const allIds = paginatedData.map(row => row.ContactId || row.id || row.attemptId);
      setSelectedCsvRows(allIds);
    } else {
      setSelectedCsvRows([]);
    }
  };

  return (
    <div className="App" style={{ textAlign: 'center', marginTop: 30, marginBottom: 20 }}>
      {userDetails.length > 0 && (
        <>
          <table
            style={{
              marginTop: 40,
              borderCollapse: "collapse",
              width: "95%",
              margin: "auto",
              backgroundColor: "#fff",
            }}
          >
            <thead>
              <tr>
                {Object.keys(userDetails[0] || {}).map((key) => (
                  <th
                    key={key}
                    style={{
                      border: "1px solid #ccc",
                      padding: 8,
                      background: "#f0f0f0",
                    }}
                  >
                    {key}
                  </th>
                ))}
                <th
                  style={{
                    border: "1px solid #ccc",
                    padding: 8,
                    background: "#f0f0f0",
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedUserData.map((row, i) => (
                <tr key={i}>
                  {Object.keys(row).map((key) => (
                    <td
                      key={key}
                      style={{ border: "1px solid #ccc", padding: 8 }}
                    >
                      {key === "isProcessed"
                        ? row[key]
                          ? <span style={{ color: 'green', fontWeight: 'bold' }}>Processed</span>
                          : <span style={{ color: 'red', fontWeight: 'bold' }}>Pending</span>
                        : row[key]}
                    </td>
                  ))}
                  <td style={{ border: "1px solid #ccc", padding: 8 }}>
                    <button
                      onClick={() => handleView(row)}
                      style={{
                        marginRight: 5,
                        background: "#007bff",
                        color: "#fff",
                        border: "none",
                        padding: "5px 8px",
                        borderRadius: 4,
                        cursor: "pointer",
                      }}
                    >
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ marginTop: 20 }}>
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="btn-paging"
            >
              Prev
            </button>
            <span>Page {currentPage} of {totalUserPages}</span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalUserPages))}
              disabled={currentPage === totalUserPages}
              className="btn-paging"
            >
              Next
            </button>
          </div>
        </>
      )}

      {csvData.length > 0 && (
        <>
          <table
            style={{
              marginTop: 40,
              borderCollapse: "collapse",
              width: "95%",
              margin: "auto",
              backgroundColor: "#fff",
            }}
          >
            <thead>
              <tr>
                <th style={{ border: '1px solid #ccc', padding: 8, background: '#f0f0f0' }}>
                  <input
                    type="checkbox"
                    checked={selectedCsvRows.length === paginatedData.length && paginatedData.length > 0}
                    onChange={e => handleSelectAllCsv(e.target.checked)}
                  />
                </th>
                {columnsToDisplay.map((key) => (
                  <th key={key} style={{ border: '1px solid #ccc', padding: 8, background: '#f0f0f0' }}>
                    {key}
                  </th>
                ))}
                <th
                  style={{
                    border: "1px solid #ccc",
                    padding: 8,
                    background: "#f0f0f0",
                  }}
                >
                  Actions
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.map((row, i) => {
                const rowId = row.ContactId || row.id || row.attemptId;
                return (
                  <tr key={i}>
                    <td style={{ border: '1px solid #ccc', padding: 8, textAlign: 'center' }}>
                      <input
                        type="checkbox"
                        checked={selectedCsvRows.includes(rowId)}
                        onChange={e => handleCsvRowSelect(rowId, e.target.checked)}
                      />
                    </td>
                    {columnsToDisplay.map((key) => (
                      <td key={key} style={{ border: '1px solid #ccc', padding: 8 }}>
                        {row[key]}
                      </td>
                    ))}
                    <td>
                      <button
                        onClick={() => handleSubmit(row)}
                        style={{
                          marginRight: 5,
                          background: "#007bff",
                          color: "#fff",
                          border: "none",
                          padding: "5px 8px",
                          borderRadius: 4,
                          cursor: "pointer",
                        }}
                      >
                        Submit to AI
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          <div style={{ marginTop: 20 }}>
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="btn-paging"
            >
              Prev
            </button>
            <span>Page {currentPage} of {totalPages}</span>
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="btn-paging"
            >
              Next
            </button>
          </div>
        </>
      )}

     {csvData.length > 0 && ( <button
        onClick={() => setShowModal(true)}
        className='btn-all'
      >
        Verify
      </button>
     )}
      {showModal && (
        <div style={{
          position: 'fixed',
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.5)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1000
        }}>
          <div style={{
            backgroundColor: 'white',
            padding: 30,
            borderRadius: 10,
            width: 450,
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.3)'
          }}>
            <h2>Submitted to aXcelerate</h2>

            {showRemarks && (
              <div style={{ marginTop: 15 }}>
                <textarea
                  placeholder="Enter Comments"
                  value={remarks}
                  onChange={(e) => setRemarks(e.target.value)}
                  rows={4}
                  style={{ width: '100%', padding: 8, borderRadius: 6, border: '1px solid #ccc' }}
                />
              </div>
            )}

            <div style={{ marginTop: 60 }}>
              <button
                onClick={() => {
                  setShowModal(false);
                  alert("Submitted to aXcelerate!");
                }}
                className='btn-all'
              >
                Approve
              </button>
              <button
                onClick={() => setShowRemarks(true)}
                className='btn-all'
              >
                Update with Comments
              </button>
              <button
                onClick={() => {
                  setShowModal(false);
                  setShowRemarks(false);
                  setRemarks('');
                }}
                className='btn-all'
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
