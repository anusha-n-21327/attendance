import { useState } from 'react'

const AttendanceRecords = ({ records, onUpdateRecord, onDeleteRecord }) => {
  const [editingId, setEditingId] = useState(null)
  const [editForm, setEditForm] = useState({})

  const handleEdit = (record) => {
    setEditingId(record.id)
    setEditForm({
      date: record.date,
      course: record.course,
      status: record.status
    })
  }

  const handleSave = (id) => {
    onUpdateRecord(id, editForm)
    setEditingId(null)
    setEditForm({})
  }

  const handleCancel = () => {
    setEditingId(null)
    setEditForm({})
  }

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      onDeleteRecord(id)
    }
  }

  const sortedRecords = [...records].sort((a, b) => new Date(b.date) - new Date(a.date))

  return (
    <div className="attendance-records">
      <h2>Attendance Records</h2>
      
      {records.length === 0 ? (
        <p className="no-records">No attendance records found. Start by adding some records!</p>
      ) : (
        <div className="table-container">
          <table className="records-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Course</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {sortedRecords.map(record => (
                <tr key={record.id}>
                  {editingId === record.id ? (
                    <>
                      <td>
                        <input
                          type="date"
                          value={editForm.date}
                          onChange={(e) => setEditForm({...editForm, date: e.target.value})}
                        />
                      </td>
                      <td>
                        <select
                          value={editForm.course}
                          onChange={(e) => setEditForm({...editForm, course: e.target.value})}
                        >
                          <option value="Course A">Course A</option>
                          <option value="Course B">Course B</option>
                        </select>
                      </td>
                      <td>
                        <select
                          value={editForm.status}
                          onChange={(e) => setEditForm({...editForm, status: e.target.value})}
                        >
                          <option value="Present">Present</option>
                          <option value="Absent">Absent</option>
                        </select>
                      </td>
                      <td>
                        <button onClick={() => handleSave(record.id)} className="save-btn">
                          Save
                        </button>
                        <button onClick={handleCancel} className="cancel-btn">
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td>{new Date(record.date).toLocaleDateString()}</td>
                      <td>{record.course}</td>
                      <td>
                        <span className={`status ${record.status.toLowerCase()}`}>
                          {record.status}
                        </span>
                      </td>
                      <td>
                        <button onClick={() => handleEdit(record)} className="edit-btn">
                          Edit
                        </button>
                        <button onClick={() => handleDelete(record.id)} className="delete-btn">
                          Delete
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}

export default AttendanceRecords