import { Link, useLocation } from "react-router-dom";
import "../styles/NotFound.css";

export default function NotFound() {
  const location = useLocation();
  return (
    <div className="not-found">
      <h2>404 - Page Not Found</h2>
      <p>Invalid URL: {location.pathname}</p>
      <Link to="/">Go Back Home</Link>
    </div>
  );
}
