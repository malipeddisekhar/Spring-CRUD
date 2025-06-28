import axios from "axios";
import { useEffect, useState } from "react";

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
    <>
      <h1>View all data</h1>

      <table border="1" cellPadding="10" color="red">
        <thead>
          <tr>
            <th>uname</th>
            <th>email</th>
            <th>psw</th>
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
    </>
  );
}

export default Viewall;
