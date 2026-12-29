import { CrossIcon } from "components";
import { Flex } from "components/flex";
import React, { MouseEventHandler } from "react";

type FileUploadProgressBarProps = {
  fileUploadProgess: number;
  handleClick: MouseEventHandler<HTMLImageElement>;
};

const FileUploadProgressBar = ({
  fileUploadProgess,
  handleClick,
}: FileUploadProgressBarProps) => {
  return (
    <Flex className="gap-[10px] w-full items-center">
      <div className="h-[7px] max-w-[295px] grow bg-[#ECEFF5] rounded-md">
        <div
          className="w-full h-full bg-[#F97066] rounded-md"
          style={{
            width: `${fileUploadProgess}%`,
          }}
        ></div>
      </div>
      <CrossIcon
        width={16}
        height={16}
        className="hover:cursor-pointer"
        onClick={handleClick}
      />
    </Flex>
  );
};

export default FileUploadProgressBar;
