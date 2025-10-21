import React, { useState } from "react";
import {
  Container,
  TextField,
  Typography,
  Paper,
  Button,
  Avatar,
  Stack,
  IconButton,
} from "@mui/material";
// import { CameraAltIcon } from "@mui/icons-material";
import CameraAltIcon from "@mui/icons-material/CameraAlt";
import { VisuallyHiddenInput } from "../components/styles/StyledComponent";
import useInputValidation from "6pp";

const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  // For login form
  const loginUsername = useInputValidation("");
  const loginPassword = useInputValidation("");

  // For sign up form
  const name = useInputValidation("");
  const signUpUsername = useInputValidation("");
  const signUpPassword = useInputValidation("");
  const bio = useInputValidation("");

  const toggleLogin = () => setIsLogin(!isLogin);
  return (
    <Container
      maxWidth="xs"
      component={"main"}
      sx={{
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          padding: 4,
          // display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {isLogin ? (
          <>
            <Typography variant="h5" style={{ textAlign: "center" }}>
              Login
            </Typography>
            <form style={{ width: "100%", marginTop: "1rem" }}>
              <TextField
                required
                fullWidth
                margin="normal"
                variant="outlined"
                id=""
                label="Username"
                // value={}
                // onChange={}
              />
              <TextField
                required
                fullWidth
                margin="normal"
                variant="outlined"
                id=""
                label="Password"
                type="password"
                // value={}
                // onChange={}
              />
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                sx={{ marginTop: "1rem" }}
              >
                Login
              </Button>
              <Typography textAlign={"center"} m={"1rem"}>
                Or
              </Typography>
              <Button
                variant="text"
                color="info"
                fullWidth
                // sx={{ marginTop: "1rem" }}
                onClick={toggleLogin}
              >
                Sign Up Instead
              </Button>
            </form>
          </>
        ) : (
          <>
            <Typography variant="h5" style={{ textAlign: "center" }}>
              Sign Up
            </Typography>
            <form style={{ width: "100%", marginTop: "1rem" }}>
              <Stack position={"relative"} width={"10rem"} margin={"0 auto"}>
                <Avatar
                  sx={{ width: "10rem", height: "10rem", objectFit: "contain" }}
                />
                <IconButton
                  aria-label=""
                  sx={{
                    position: "absolute",
                    bottom: 0,
                    right: 0,
                    color: "white",
                    bgcolor: "rgba(0,0,0,0.5)",
                    ":hover": { bgcolor: "rgba(0,0,0,0.7)" },
                  }}
                  // onClick={}
                  component="label"
                >
                  <CameraAltIcon />
                  <VisuallyHiddenInput type="file" />
                </IconButton>
              </Stack>
              <TextField
                required
                fullWidth
                margin="normal"
                variant="outlined"
                id="name"
                label="Name"
                value={name.value}
                onChange={name.changeHandler}
              />
              <TextField
                required
                fullWidth
                margin="normal"
                variant="outlined"
                id=""
                label="Bio"
                value={bio.value}
                onChange={bio.changeHandler}
              />
              <TextField
                required
                fullWidth
                margin="normal"
                variant="outlined"
                id=""
                label="Username"
                value={signUpUsername.value}
                onChange={signUpUsername.changeHandler}
              />
              <TextField
                required
                fullWidth
                margin="normal"
                variant="outlined"
                id=""
                label="Password"
                type="password"
                value={signUpPassword.value}
                onChange={signUpPassword.changeHandler}
              />
              <Button
                variant="contained"
                color="primary"
                type="submit"
                fullWidth
                sx={{ marginTop: "1rem" }}
              >
                Sign UP
              </Button>
              <Typography textAlign={"center"} m={"1rem"}>
                Or
              </Typography>
              <Button
                variant="text"
                color="info"
                fullWidth
                // sx={{ marginTop: "1rem" }}
                onClick={toggleLogin}
              >
                Already Signup ? Sign In
              </Button>
            </form>
          </>
        )}
      </Paper>
    </Container>
  );
};

export default Login;
