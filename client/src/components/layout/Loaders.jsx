import React from "react";
import { Grid, Skeleton } from "@mui/material";

export const LayoutLoader = () => {
  return (
    <Grid container height={"calc(100vh - 4rem)"} spacing={2}>
      <Grid
        size={{ md: 4, lg: 3 }}
        sx={{ display: { xs: "none", md: "block" } }}
      >
        <Skeleton variant="rectangular" width={"100%"} height={"100%"} />
      </Grid>

      {/* Main Content */}
      <Grid size={{ xs: 12, sm: 8, md: 4, lg: 6 }}>
        <Skeleton variant="rectangular" width={"100%"} height={"100%"} />
      </Grid>

      {/* Right Sidebar */}
      <Grid
        size={{ md: 4, lg: 3 }}
        sx={{ display: { xs: "none", md: "block" } }}
      >
        <Skeleton variant="rectangular" width={"100%"} height={"100%"} />
      </Grid>
    </Grid>
  );
};
