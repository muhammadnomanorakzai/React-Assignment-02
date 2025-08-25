import { useState, useEffect } from "react";
import "./Users.css";
import axios from "axios";
import Card from "../Card/Card";

function Users() {
  const [Isloding, setIsloding] = useState(true);
  const [isError, setIsError] = useState(false);
  const [users, setUsers] = useState(null);

  useEffect(() => {
    const getUsers = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users"
        );
        setUsers(response?.data);
      } catch (error) {
        console.log(error);
        setIsError(true);
      } finally {
        setIsloding(false);
      }
    };
    getUsers();
  }, []);

  if (Isloding) return <h2>loding....</h2>;
  if (isError) return <h2>Something Went Wrong</h2>;
  return (
    <>
      <div className="card-container">
        {users?.map((user) => (
          <div className="card" key={`user-${user?.id}`}>
            <h3 className="card-title">{user?.username}</h3>
            <p>
              <strong>ID:</strong> {user?.id}
            </p>
            <p>
              <strong>Email:</strong> {user?.email}
            </p>
            <p>
              <strong>Phone:</strong> {user?.phone}
            </p>
            <p>
              <strong>Website:</strong> {user?.website}
            </p>
            <p>
              <strong>City:</strong> {user?.address.city}
            </p>
          </div>
        ))}
      </div>
    </>
  );
}

export default Users;
