import { Avatar, AvatarGroup, Box, Stack } from "@mui/material";
import React from "react";

const AvatarCard = ({ avatar = [], index = 4 }) => {
  return (
    <Stack direction={"row"} spacing={0.5}>
      <AvatarGroup max={index}>
        <Box width={"5rem"} height={"3rem"}>
          {avatar.map((imgSrc, idx) => (
            <Avatar
              key={Math.random() * 100}
              src={imgSrc}
              alt={`Avatar ${idx}`}
              sx={{
                width: "2rem",
                height: "2rem",
                position: "absolute",
                left: { xs: `${idx + 0.5}rem`, sm: `${idx}rem` },
              }}
            />
          ))}
        </Box>
      </AvatarGroup>
    </Stack>
  );
};

export default AvatarCard;
