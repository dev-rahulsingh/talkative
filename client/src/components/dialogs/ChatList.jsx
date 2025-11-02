import React from "react";
import { Stack } from "@mui/material";
import ChatItem from "../shared/ChatItem";

const ChatList = ({
  w = "100",
  chats = [],
  chatID,
  onlineusers = [],
  newMessageAlert = [{ chatID, count: null }],
  handleDeleteChat,
}) => {
  return (
    <Stack width={w}>
      {chats?.map((chat, i) => {
        const { avatar, name, _id, groupChat, member } = chat;
        const newMessageCount = newMessageAlert.find(
          ({ chatID }) => chatID === _id
        )
          ? newMessageAlert.find((msg) => msg.chatID === _id).count
          : null;

        const isOnline = member?.some((m) => onlineusers.includes(m));
        return (
          <ChatItem
            index={i}
            avatar={avatar}
            isOnline={isOnline}
            newMessageAlert={newMessageCount}
            name={name}
            key={_id}
            _id={_id}
            groupChat={groupChat}
            sameSender={chatID === _id}
            handleDeleteChat={handleDeleteChat}
          />
        );
      })}
    </Stack>
  );
};

export default ChatList;
