import React from "react";
import { Avatar, Stack, Typography } from "@mui/material";
import { Face, AlternateEmail, CalendarMonth } from "@mui/icons-material";
import moment from "moment";
const Profile = () => {
  return (
    <Stack spacing={"2rem"} alignItems="center" direction={"column"}>
      <Avatar
        sx={{
          width: 150,
          height: 150,
          objectFit: "contain",
          marginBottom: "1rem",
          border: "5px solid #fff",
        }}
      />
      <ProfileCard heading={"Bio"} text={"afafdafdfgb hghfdghbb djhdthgf"} />
      <ProfileCard
        heading={"Username"}
        text={"rahul_Singh"}
        Icon={<AlternateEmail />}
      />
      <ProfileCard heading={"Name"} text={"Rahul S"} Icon={<Face />} />
      <ProfileCard
        heading={"Joined"}
        text={moment("2025-11-03T00:00:00.000Z").fromNow()}
        Icon={<CalendarMonth />}
      />
    </Stack>
  );
};

const ProfileCard = ({ text, Icon, heading }) => (
  <Stack
    direction={"row"}
    alignItems={"center"}
    spacing={"1rem"}
    // color="white"
    textAlign={"center"}
  >
    {Icon && Icon}
    <Stack>
      <Typography variant=""> {text} </Typography>
      <Typography variant="caption" color="#000">
        {heading}
      </Typography>
    </Stack>
  </Stack>
);
export default Profile;
