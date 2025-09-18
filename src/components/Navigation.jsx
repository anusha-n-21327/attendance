const Navigation = ({ currentPage, onPageChange }) => {
  const pages = [
    { id: 'entry', label: 'Attendance Entry' },
    { id: 'records', label: 'Attendance Records' },
    { id: 'report', label: 'Attendance Report' }
  ]

  return (
    <nav className="navigation">
      {pages.map(page => (
        <button
          key={page.id}
          className={`nav-btn ${currentPage === page.id ? 'active' : ''}`}
          onClick={() => onPageChange(page.id)}
        >
          {page.label}
        </button>
      ))}
    </nav>
  )
}

export default Navigation