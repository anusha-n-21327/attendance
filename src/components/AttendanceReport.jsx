const AttendanceReport = ({ records }) => {
  const calculateStats = (course) => {
    const courseRecords = records.filter(record => record.course === course)
    const present = courseRecords.filter(record => record.status === 'Present').length
    const absent = courseRecords.filter(record => record.status === 'Absent').length
    const total = courseRecords.length
    const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0

    return { present, absent, total, percentage }
  }

  const courseAStats = calculateStats('Course A')
  const courseBStats = calculateStats('Course B')

  const getRecentRecords = (course, limit = 5) => {
    return records
      .filter(record => record.course === course)
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, limit)
  }

  return (
    <div className="attendance-report">
      <h2>Attendance Report</h2>
      
      <div className="report-grid">
        {/* Course A Report */}
        <div className="course-report">
          <h3>Course A</h3>
          <div className="stats-card">
            <div className="stat-item">
              <span className="stat-label">Total Classes:</span>
              <span className="stat-value">{courseAStats.total}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Present:</span>
              <span className="stat-value present">{courseAStats.present}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Absent:</span>
              <span className="stat-value absent">{courseAStats.absent}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Attendance %:</span>
              <span className={`stat-value percentage ${courseAStats.percentage >= 75 ? 'good' : 'poor'}`}>
                {courseAStats.percentage}%
              </span>
            </div>
          </div>
          
          <div className="recent-records">
            <h4>Recent Records</h4>
            {getRecentRecords('Course A').length > 0 ? (
              <ul>
                {getRecentRecords('Course A').map(record => (
                  <li key={record.id} className={`record-item ${record.status.toLowerCase()}`}>
                    <span className="record-date">{new Date(record.date).toLocaleDateString()}</span>
                    <span className={`record-status ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-records">No records available</p>
            )}
          </div>
        </div>

        {/* Course B Report */}
        <div className="course-report">
          <h3>Course B</h3>
          <div className="stats-card">
            <div className="stat-item">
              <span className="stat-label">Total Classes:</span>
              <span className="stat-value">{courseBStats.total}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Present:</span>
              <span className="stat-value present">{courseBStats.present}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Absent:</span>
              <span className="stat-value absent">{courseBStats.absent}</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Attendance %:</span>
              <span className={`stat-value percentage ${courseBStats.percentage >= 75 ? 'good' : 'poor'}`}>
                {courseBStats.percentage}%
              </span>
            </div>
          </div>
          
          <div className="recent-records">
            <h4>Recent Records</h4>
            {getRecentRecords('Course B').length > 0 ? (
              <ul>
                {getRecentRecords('Course B').map(record => (
                  <li key={record.id} className={`record-item ${record.status.toLowerCase()}`}>
                    <span className="record-date">{new Date(record.date).toLocaleDateString()}</span>
                    <span className={`record-status ${record.status.toLowerCase()}`}>
                      {record.status}
                    </span>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="no-records">No records available</p>
            )}
          </div>
        </div>
      </div>

      {/* Overall Summary */}
      <div className="overall-summary">
        <h3>Overall Summary</h3>
        <div className="summary-stats">
          <div className="summary-item">
            <span className="summary-label">Total Records:</span>
            <span className="summary-value">{records.length}</span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Overall Present:</span>
            <span className="summary-value present">
              {records.filter(r => r.status === 'Present').length}
            </span>
          </div>
          <div className="summary-item">
            <span className="summary-label">Overall Absent:</span>
            <span className="summary-value absent">
              {records.filter(r => r.status === 'Absent').length}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AttendanceReport