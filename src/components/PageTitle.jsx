import { Typography } from "@mui/material";
import React from "react";

const PageTitle = ({ title }) => {
  return (
    <Typography fontSize={24} fontWeight={700}>
      {title}
    </Typography>
  );
};

export default PageTitle;
