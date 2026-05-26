import { Outlet } from "react-router-dom";
import './Auth.css'

export default function Auth() {
  return (
    <div className="auth d-flex justify-content-center align-items-center min-vh-100 ">
      <Outlet />
    </div>
  )
}
