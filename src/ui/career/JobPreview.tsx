import { Button, Typography } from "components";
import { Flex, FlexColumn } from "components/flex";
import { LocationBlue } from "icons";
import React, { useState } from "react";
import { Modal } from "antd";
// import React, { useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faCircleXmark,
  faCopy,
} from "@fortawesome/free-solid-svg-icons";
import { ChevronRight } from "icons";
import { ButtonWithCenteredText } from "components/button2";
// import { Button, Typography } from "components";
// eimport { Flex, FlexColumn } from "components/flex";

type JobPreviewProps = {
  skills: string[];
  jobTitle: string;
  jobId: string;
  jobDescription: string;
  openJobDescModal: React.Dispatch<React.SetStateAction<boolean>>;

  setApplicationTitle: React.Dispatch<React.SetStateAction<string>>;
  setSelectedJobId: React.Dispatch<React.SetStateAction<number | null>>;
  handleFormModalOpen: (title: string, jobId: number) => void;
};

const JobPreview = ({
  jobTitle,
  jobDescription,
  skills,
  setApplicationTitle,
  setSelectedJobId,
  openJobDescModal,
  jobId,
  handleFormModalOpen,
}: JobPreviewProps) => {
  const handleClick = () => {
    handleFormModalOpen(jobTitle, +jobId);
  };

  return (
    <FlexColumn className="w-full max-w-[336px] 2xl:max-w-[610px] gap-5 bg-white border-border-comment border-[0.8px] rounded-[14px] justify-between p-6 shadow-[0px_0px_1px_0px_rgba(2,32,71,0.10),0px_18px_35px_0px_rgba(2,32,71,0.06)]">
      <Typography
        variant="heading10"
        classname="text-main-deepBlue font-medium tracking-[-0.818px] leading-[90%]"
      >
        {jobTitle}
      </Typography>

      <div
        className="text-main-deepBlue opacity-80 text-[16px] font-[400] clamp-2-lines tracking-[0.5px] leading-[130%] sm:leading-[140%] mt-auto"
        dangerouslySetInnerHTML={{ __html: jobDescription }}
      ></div>

      <Flex className="gap-3 overflow-hidden">
        <Flex className="items-center justify-center gap-2 px-[10px] py-1 text-main-deepBlue bg-[#F4F5F6] rounded-full">
          <LocationBlue />
          <Typography
            classname="text-center text-main-deepBlue opacity-80 !font-book !font-normal"
            variant="title-semi-button"
          >
            Remote
          </Typography>
        </Flex>
        {skills.map((skill, id) => {
          return (
            <Typography
              key={id}
              classname="text-center px-[10px] py-1 text-main-deepBlue opacity-80 bg-[#F4F5F6] rounded-full flex items-center justify-center !font-book whitespace-nowrap"
              variant="title-semi-button4"
            >
              {skill}
            </Typography>
          );
        })}
      </Flex>
      <Flex className="justify-between gap-[20px]">
        <Button
          onClick={() => {
            openJobDescModal(true);
          }}
          className="uppercase w-full 1xl:w-[274px] h-[40px] border-[1px] border-[#DEE2E7] text-main-deepBlue hover:bg-main-hoverWhite !px-0 font-man"
          variant="secondaryV2"
          typoVariant="body"
        >
          VIEW DETAILS
        </Button>

        <ButtonWithCenteredText
          onClick={handleClick}
          className="uppercase w-full 1xl:w-[274px] h-[40px] bg-[#F97066] text-white px-0 sm:px-2 font-man border-[1.5px] border-[rgba(255,255,255,0.14)]"
          variant="secondaryV2"
          typoVariant="body"
          endIcon={
            <ChevronRight className="fill-white absolute top-[12px] right-[2px]" />
          }
        >
          APPLY NOW
        </ButtonWithCenteredText>
      </Flex>
    </FlexColumn>
  );
};

export default JobPreview;
