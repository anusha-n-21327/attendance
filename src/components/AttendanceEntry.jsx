import { useState } from 'react'

const AttendanceEntry = ({ onAddRecord }) => {
  const [date, setDate] = useState('')
  const [course, setCourse] = useState('')
  const [status, setStatus] = useState('')
  const [message, setMessage] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    
    if (!date || !course || !status) {
      setMessage('Please fill in all fields.')
      return
    }

    const record = {
      date,
      course,
      status
    }

    onAddRecord(record)
    
    // Clear form
    setDate('')
    setCourse('')
    setStatus('')
    setMessage('Attendance record added successfully!')
    
    // Clear success message after 3 seconds
    setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className="attendance-entry">
      <h2>Mark Attendance</h2>
      <form onSubmit={handleSubmit} className="entry-form">
        <div className="form-group">
          <label htmlFor="date">Date:</label>
          <input
            type="date"
            id="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="course">Course:</label>
          <select
            id="course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="">Select Course</option>
            <option value="Course A">Course A</option>
            <option value="Course B">Course B</option>
          </select>
        </div>
        
        <div className="form-group">
          <label htmlFor="status">Attendance Status:</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            required
          >
            <option value="">Select Status</option>
            <option value="Present">Present</option>
            <option value="Absent">Absent</option>
          </select>
        </div>
        
        <button type="submit" className="submit-btn">Save Record</button>
      </form>
      
      {message && (
        <div className={`message ${message.includes('successfully') ? 'success' : 'error'}`}>
          {message}
        </div>
      )}
    </div>
  )
}

export default AttendanceEntry