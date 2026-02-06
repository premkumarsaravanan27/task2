import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://randomuser.me/api/?results=5')
      .then(response => response.json())
      .then(data => {
        setUsers(data.results)
        setLoading(false)
      })
      .catch(error => {
        console.error('Error fetching data:', error)
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div className="loading-container">
        <p className="loading-text">Loading...</p>
      </div>
    )
  }

  return (
    <div className="app-container">
      <h1 className="title">User Directory</h1>
      <div className="user-grid">
        {users.map((user, index) => (
          <div key={index} className="user-card">
            <div className="image-container">
              <img 
                src={user.picture.large} 
                alt={`${user.name.first} ${user.name.last}`} 
                className="user-image"
              />
            </div>
            <div className="user-info">
              <h2 className="user-name">
                {user.name.first} {user.name.last}
              </h2>
              <p className="user-email">{user.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App

