import { Typography } from "components";
import React from "react";

const FormErrorMsg = ({ errMessage }: { errMessage: string | undefined }) => {
  return (
    <Typography variant="title3" classname="text-main-orange block">
      {errMessage}
    </Typography>
  );
};

export default FormErrorMsg;
