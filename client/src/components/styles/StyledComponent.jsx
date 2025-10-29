import { styled } from "@mui/material";
import { Link } from "react-router-dom";

export const VisuallyHiddenInput = styled("input")({
  border: 0,
  clip: "rect(0 0 0 0)",
  height: 1,
  margin: -1,
  overflow: "hidden",
  padding: 0,
  position: "absolute",
  width: 1,
});

export const StyledLink = styled(Link)({
  textDecoration: "none",
  color: "Black",
  padding: "1rem",
  "&:hover": {
    backgroundColor: "#f0f0f0",
  },
});
