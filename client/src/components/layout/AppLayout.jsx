import React from "react";
import Header from "./Header";
import Title from "../shared/Title";
import Grid from "@mui/material/Grid";

const AppLayout = () => (WrappedComponent) => {
  return (props) => {
    return (
      <>
        <Title />
        <Header />

        <Grid container height={"calc(100vh - 4rem)"}>
          <Grid
            size={{ md: 4, lg: 3 }}
            sx={{ display: { xs: "none", md: "block" }, bgcolor: "green" }}
          >
            Left Sidebar
          </Grid>

          {/* Main Content */}
          <Grid size={{ xs: 12, sm: 8, md: 4, lg: 6 }} sx={{ bgcolor: "blue" }}>
            <WrappedComponent {...props} />
          </Grid>

          {/* Right Sidebar */}
          <Grid
            size={{ md: 4, lg: 3 }}
            sx={{ display: { xs: "none", md: "block" }, bgcolor: "green" }}
          >
            Right Sidebar
          </Grid>
        </Grid>

        <div>Footer</div>
      </>
    );
  };
};

export default AppLayout;
