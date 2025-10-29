import React from "react";
import Header from "./Header";
import Title from "../shared/Title";
import Grid from "@mui/material/Grid";
import ChatList from "../dialogs/ChatList";
import { SampleChats } from "../../constants/sampleData";

const AppLayout = () => (WrappedComponent) => {
  return (props) => {
    return (
      <>
        <Title />
        <Header />

        <Grid container height={"calc(100vh - 4rem)"}>
          <Grid
            size={{ md: 4, lg: 3 }}
            sx={{ display: { xs: "none", md: "block" } }}
          >
            <ChatList chats={SampleChats} chatID={"1"} />
          </Grid>

          {/* Main Content */}
          <Grid size={{ xs: 12, sm: 8, md: 4, lg: 6 }}>
            <WrappedComponent {...props} />
          </Grid>

          {/* Right Sidebar */}
          <Grid
            size={{ md: 4, lg: 3 }}
            sx={{ display: { xs: "none", md: "block" } }}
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
