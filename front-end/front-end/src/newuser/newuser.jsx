
import "./newuser.css"
import { useState } from "react"
import axios from "axios"

export default function Userform() {

  const [newuser, setUser] = useState({
    name: "",
    email: "",
    address: "",
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setUser({ ...newuser, [name]: value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const res = await axios.post(
        "http://localhost:8000/api/create",
        newuser
      )

      console.log(res.data)

      // Reset form after submit
      setUser({
        name: "",
        email: "",
        address: "",
      })

    } catch (error) {
      console.error(error)
    }
  }

  return (
    <div className="form-container">
  <h2>Add New User</h2>

  <form onSubmit={handleSubmit}>
    
    <div className="form-group">
      <label>Nom</label>
      <input
        type="text"
        name="name"
        value={newuser.name}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Email</label>
      <input
        type="email"
        name="email"
        value={newuser.email}
        onChange={handleChange}
      />
    </div>

    <div className="form-group">
      <label>Address</label>
      <input
        type="text"
        name="address"
        value={newuser.address}
        onChange={handleChange}
      />
    </div>

    <button type="submit" className="submit-btn">
      Submit
    </button>

  </form>
</div>

  )
}
