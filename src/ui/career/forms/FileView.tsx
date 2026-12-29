import { PdfIcon, TrashIconRed, Typography } from "components";
import { Flex } from "components/flex";
import React from "react";
import { UploadedFileInfo } from "./GeneralFileUpload";

type ShowCvFileNameProps = {
  uploadedFileInfo: UploadedFileInfo | null;
  file?: File | null;
  handleClick: () => void;
};

const FileView = ({
  uploadedFileInfo,
  file,
  handleClick,
}: ShowCvFileNameProps) => {
  return (
    <Flex className="items-center w-full">
      <PdfIcon width={18} height={18} className="mr-3" />
      <Typography
        variant="title"
        classname="text-[#012859] font-sans max-w-[165px] overflow-hidden text-ellipsis whitespace-nowrap translate-y-[2px]"
      >
        {uploadedFileInfo ? uploadedFileInfo.originalFileName : null}
      </Typography>
      {uploadedFileInfo ? (
        <div onClick={handleClick} className="ml-auto">
          <TrashIconRed
            width={18}
            height={18}
            className="hover:cursor-pointer"
          />
        </div>
      ) : null}
    </Flex>
  );
};

export default FileView;
