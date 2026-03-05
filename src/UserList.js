import React, { useState, useEffect } from "react";
import axios from "axios";
import "./UserList.css";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  return (
    <section className="user-section">
      <h2 className="section-title">All Users</h2>
      <div className="user-grid">
        {listOfUser.map((user) => (
          <div className="user-card" key={user.id}>
            <div className="user-avatar">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div className="user-info">
              <h3 className="user-name">{user.name}</h3>
              <p className="user-username">@{user.username}</p>
              <div className="user-details">
                <span className="detail-item">
                  <span className="icon">✉️</span>
                  <a href={`mailto:${user.email}`}>{user.email}</a>
                </span>
                <span className="detail-item">
                  <span className="icon">📞</span>
                  {user.phone}
                </span>
                <span className="detail-item">
                  <span className="icon">🌐</span>
                  <a
                    href={`https://${user.website}`}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {user.website}
                  </a>
                </span>
                <span className="detail-item">
                  <span className="icon">📍</span>
                  {user.address.city}
                </span>
                <span className="detail-item">
                  <span className="icon">🏢</span>
                  {user.company.name}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default UserList;
