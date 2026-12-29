import { Modal } from "antd";
import React, { useEffect, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faCircleXmark,
  faCopy,
} from "@fortawesome/free-solid-svg-icons";
import { ChevronRight } from "icons";
import { Button, CrossIcon, Typography } from "components";
import { Flex, FlexColumn } from "components/flex";
import { Career } from "reducers/careers.reducer";

type JobDescriptionProps = {
  careerData: Career;
  isJobDescModalOpen: boolean;
  closeJobDescModal: () => void;

  handleFormModalOpen: (title: string, jobId: number) => void;
};

const JobDescription = ({
  careerData: {
    jobId,
    jobTitle,
    skills,
    jobDescription,
    jobExperienceTime,
    jobExperienceTimeType,
    jobResponsibilities,
    requiredSkills,
    education,
  },
  isJobDescModalOpen,
  closeJobDescModal,

  handleFormModalOpen,
}: JobDescriptionProps) => {
  const jobDescriptionHtml = { __html: jobDescription };
  const jobResponsibilitiesHtml = { __html: jobResponsibilities };
  const requiredSkillsHtml = { __html: requiredSkills };
  const educationHtml = { __html: education };

  const handleApplyNow = () => {
    handleFormModalOpen(jobTitle, +jobId);
    closeJobDescModal();
  };

  return (
    <Modal
      centered
      open={isJobDescModalOpen}
      style={{
        marginTop: "129px",
        marginBottom: "129px",
      }}
      onCancel={closeJobDescModal}
      className="relative !w-[1045px]"
      mask={false}
      footer={null}
      closable={false}
    >
      <div className="sm:mx-4 sm:my-[5px]">
        <Flex className="align-center sm:justify-between gap-[27px] items-center mb-6 flex-col sm:flex-row relative">
          <Typography
            variant="heading10"
            classname="text-main-deepBlue font-medium !leading-[120%] !tracking-[-0.818px]"
          >
            {jobTitle}
          </Typography>

          <Button
            className="uppercase w-[206px] h-[40px] bg-[#F97066] text-white font-[600] sm:ml-auto sm:mr-[30px] !px-4"
            variant="secondaryV2"
            onClick={handleApplyNow}
            typoVariant="title-semi-button3"
            typographyClassName="tracking-[2px] uppercase font-demi translate-y-[1px] translate-x-[1.2px]"
          >
            APPLY NOW
          </Button>
          <CrossIcon
            width={25}
            height={25}
            className="hover:cursor-pointer absolute -top-3 -right-3 sm:top-[8px] sm:right-0"
            onClick={() => {
              closeJobDescModal();
            }}
          />
        </Flex>
        {/* main application  */}
        <Flex className="border-t-[1px] border-[#E3F0F9] flex-col sm:flex-row">
          {/* left hand side part  */}
          <FlexColumn className="gap-[30px] sm:border-r-[1px] pt-[30px] pb-[15px] sm:pr-10 1xl:w-[707px]">
            {/* job responsibility  */}
            <FlexColumn className="gap-[15px]">
              <Typography
                variant="body7"
                classname="text-[#013E88] font-sans tracking-[1.5px] uppercase !leading-normal"
              >
                JOB DESCRIPTION
              </Typography>
              <div
                className="rich-text-job-description leading-[20.8px] tracking-[0.5px]"
                dangerouslySetInnerHTML={jobDescriptionHtml}
              ></div>
            </FlexColumn>

            <FlexColumn className="gap-[15px]">
              <Typography
                variant="body7"
                classname="text-[#013E88] font-sans tracking-[1.5px] uppercase leading-[20.8px]"
              >
                JOB RESPONSIBILITIES
              </Typography>

              <div
                className="list-disc ml-6 marker:text-[rgba(1,62,136,0.75)] text-main-deepBlue rich-text-job-responsibilities"
                dangerouslySetInnerHTML={jobResponsibilitiesHtml}
              ></div>
            </FlexColumn>

            {education ? (
              <FlexColumn className="gap-[15px] ">
                <Typography
                  variant="body7"
                  classname="text-[#013E88] font-sans tracking-[1.5px] uppercase"
                >
                  Education
                </Typography>

                <div
                  className="rich-text-job-description leading-[23.4px] tracking-[0.5px]"
                  dangerouslySetInnerHTML={educationHtml}
                ></div>
              </FlexColumn>
            ) : null}
            <FlexColumn className="gap-[15px] ">
              <Typography
                variant="body7"
                classname="text-[#013E88] font-sans tracking-[1.5px] uppercase !leading-normal"
              >
                REQUIRED SKILLS
              </Typography>

              <div
                className="ml-6 rich-text-required-skills leading-[20.8px]"
                dangerouslySetInnerHTML={requiredSkillsHtml}
              ></div>
            </FlexColumn>
          </FlexColumn>
          {/* Right hand side part  */}
          <FlexColumn className="gap-[30px] pt-[30px] pb-[15px] sm:pl-10 1xl:w-[259px]">
            <FlexColumn className="gap-3">
              <Typography
                variant="body8"
                classname="text-main-deepBlue tracking-[1.5px] font-sans"
              >
                LOCATION
              </Typography>
              <Typography
                variant="body9"
                classname="opacity-80 font-sans text-main-deepBlue tracking-[0.5px] leading-[111.111%]"
              >
                Remote
              </Typography>
            </FlexColumn>
            <FlexColumn className="gap-3">
              <Typography
                variant="body8"
                classname="text-main-deepBlue tracking-[1.5px] font-sans"
              >
                EXPERIENCE
              </Typography>
              <Typography
                variant="body9"
                classname="opacity-80 font-sans text-main-deepBlue tracking-[0.5px] leading-[111.111%]"
              >
                {jobExperienceTime} {jobExperienceTimeType}
              </Typography>
            </FlexColumn>
            <FlexColumn className="gap-3">
              <Typography
                variant="body8"
                classname="text-main-deepBlue tracking-[1.5px] font-sans"
              >
                SKILLS
              </Typography>
              <Flex className="flex-wrap gap-[10px]">
                {skills.map((skill, id) => {
                  return (
                    <Typography
                      key={id}
                      classname="text-center p-[10px] text-main-deepBlue opacity-80 bg-[#F4F5F6] rounded-full flex items-center justify-center leading-[111.111%] !font-sans tracking-[0.5px]"
                      variant="body9"
                    >
                      {skill}
                    </Typography>
                  );
                })}
              </Flex>
            </FlexColumn>
          </FlexColumn>
        </Flex>
      </div>
    </Modal>
  );
};

export default JobDescription;
