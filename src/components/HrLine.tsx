import React from "react";
type HrLineProps = {
  className: string;
};
const HrLine = ({ className }: HrLineProps) => {
  return <hr className={className}></hr>;
};

export default HrLine;
