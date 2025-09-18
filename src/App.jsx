import { useState, useEffect } from 'react'
import Login from './components/Login'
import AttendanceEntry from './components/AttendanceEntry'
import AttendanceRecords from './components/AttendanceRecords'
import AttendanceReport from './components/AttendanceReport'
import Navigation from './components/Navigation'
import './App.css'

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [currentPage, setCurrentPage] = useState('entry')
  const [attendanceRecords, setAttendanceRecords] = useState([])

  // Load attendance records from localStorage on component mount
  useEffect(() => {
    const savedRecords = localStorage.getItem('attendanceRecords')
    if (savedRecords) {
      setAttendanceRecords(JSON.parse(savedRecords))
    }
  }, [])

  // Save attendance records to localStorage whenever records change
  useEffect(() => {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords))
  }, [attendanceRecords])

  const handleLogin = () => {
    setIsLoggedIn(true)
  }

  const handleLogout = () => {
    setIsLoggedIn(false)
    setCurrentPage('entry')
  }

  const addAttendanceRecord = (record) => {
    const newRecord = {
      ...record,
      id: Date.now() // Simple ID generation
    }
    setAttendanceRecords([...attendanceRecords, newRecord])
  }

  const updateAttendanceRecord = (id, updatedRecord) => {
    setAttendanceRecords(attendanceRecords.map(record => 
      record.id === id ? { ...updatedRecord, id } : record
    ))
  }

  const deleteAttendanceRecord = (id) => {
    setAttendanceRecords(attendanceRecords.filter(record => record.id !== id))
  }

  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'entry':
        return <AttendanceEntry onAddRecord={addAttendanceRecord} />
      case 'records':
        return (
          <AttendanceRecords 
            records={attendanceRecords}
            onUpdateRecord={updateAttendanceRecord}
            onDeleteRecord={deleteAttendanceRecord}
          />
        )
      case 'report':
        return <AttendanceReport records={attendanceRecords} />
      default:
        return <AttendanceEntry onAddRecord={addAttendanceRecord} />
    }
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Student Attendance System</h1>
        <button onClick={handleLogout} className="logout-btn">
          Logout
        </button>
      </header>
      <Navigation currentPage={currentPage} onPageChange={setCurrentPage} />
      <main className="app-main">
        {renderCurrentPage()}
      </main>
    </div>
  )
}

export default App
