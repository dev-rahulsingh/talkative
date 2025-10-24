import React from "react";
import { Helmet } from "react-helmet";

const Title = ({
  title = "Talkative - Chat App",
  description = "this is the chat app called talkative",
}) => {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
    </Helmet>
  );
};

export default Title;
