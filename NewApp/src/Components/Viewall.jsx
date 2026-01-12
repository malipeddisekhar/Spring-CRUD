import axios from "axios";
import { useEffect, useState } from "react";
import '../css/Viewall.css';

function Viewall() {
  const [data, setdata] = useState([]); // state to store API data

  useEffect(() => {
    const fetchData = async () => {
      const res = await axios.get("http://localhost:1234/api/crud/vall");
      console.log(res);
      console.log(res.data);
      setdata(res.data);
    };
    fetchData();
  }, []);

  return (
    <div className="viewall-page">
      <div className="viewall-container">
        <h1>View All Data</h1>

        <div className="table-wrapper">
          <table>
            <thead>
              <tr>
                <th>Username</th>
                <th>Email</th>
                <th>Password</th>
              </tr>
            </thead>
            <tbody>
              {data.map((d, index) => (
                <tr key={index}>
                  <td>{d.uname}</td>
                  <td>{d.email}</td>
                  <td>{d.psw}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Viewall;
