import { Link } from "react-router-dom";
import { Typography } from "../components/style/Typography_styled";

export default function NotFound() {
  return (
    <div>
      <Typography fontSize="bodyTitleFontSize" fontWeight="bold" color="error">
        Page not found
      </Typography>
      <p style={{ marginTop: "0.75rem" }}>
        <Link to="/">Return home</Link>
      </p>
    </div>
  );
}
