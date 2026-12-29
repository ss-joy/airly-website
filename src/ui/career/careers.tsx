import React, { useEffect, useState } from "react";
import { getCareers } from "actions/careers.action";
import { useAppDispatch, useAppSelector } from "store/hooks";

import { Button, Canvas, Typography } from "components";
import { Flex } from "components/flex";
import JobCard from "ui/career/JobCard";
import dynamic from "next/dynamic";
import { Modal } from "antd";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCheck,
  faCircleXmark,
  faCopy,
} from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";

const ApplicantForm = dynamic(() => import("./forms/ApplicantForm"), {
  ssr: false,
});

const CareersSection = () => {
  const [isFormModalOpen, setIsFormModalOpen] = useState<boolean>(false);
  const [applicationTitle, setApplicationTitle] = useState("");
  const [selectedJobId, setSelectedJobId] = useState<number | null>(null);
  const [isThankYouModalOpen, setIsThankYouModalOpen] =
    useState<boolean>(false);
  const [isFormSubmissionErrorModalOpen, setIsFormSubmissionErrorModalOpen] =
    useState<boolean>(false);

  const [copySuccess, setCopySuccess] = useState("");
  const [show, setShow] = useState(false);

  const dispatch = useAppDispatch();
  const careers = useAppSelector((state) => state.careers.careers);
  const careersLoading = useAppSelector((state) => state.careers.loading);

  useEffect(() => {
    dispatch(getCareers());
  }, [dispatch]);

  const handleFormModalOpen = (title: string, jobId: number) => {
    setIsFormModalOpen(true);
    setApplicationTitle(title);
    setSelectedJobId(jobId);
  };

  const handleCancel = () => {
    setIsFormModalOpen(false);
  };

  const closeThankYouModal = () => {
    setIsThankYouModalOpen(false);
  };

  const closeFormSubmissionErrorModal = () => {
    setIsFormSubmissionErrorModalOpen(false);
  };

  const copyToClipBoard = async (copyMe: string) => {
    try {
      await navigator.clipboard.writeText(copyMe);
      setCopySuccess("Copied");
    } catch (err) {
      setCopySuccess("Failed to copy!");
    }
  };
  return (
    <Canvas
      containerClassName="2xl:w-[1264px]"
      classname="bg-main-lightBlue px-5 sm:px-[36px] 1xl:px-[87px] sm:pb-[75px] 1xl:pb-[94px]"
    >
      <div className="max-w-desktop-hd mx-auto w-full mt-[50px] sm:mt-[73px]">
        <Typography
          variant="heading9"
          classname="text-main-deepBlue font-medium tracking-[-2.045px]"
        >
          Careers
        </Typography>
        <Typography
          variant="body5"
          classname="block text-main-deepBlue 1xl:w-[860px] leading-[130%]"
        >
          Join Airly Studio: Craft Innovative Digital Experiences, Collaborate
          with Creative Minds, and Elevate Your Career in the World of Design
          and Web Development
        </Typography>

        <Flex className="gap-6 1xl:gap-[32px] flex-wrap mt-[55px] justify-center x:justify-start">
          {careers.length === 0 && !careersLoading ? (
            <div className="flex w-full flex-col items-center justify-center">
              <Typography
                variant="heading9"
                classname="text-main-deepBlue font-medium"
              >
                404!
              </Typography>
              <Typography variant="body5" classname="block text-main-deepBlue">
                Currently, No recruitment is available!
              </Typography>
            </div>
          ) : (
            <>
              {careers.map((career) => {
                return (
                  <JobCard
                    key={career.jobId}
                    careerData={career}
                    setApplicationTitle={setApplicationTitle}
                    setSelectedJobId={setSelectedJobId}
                    handleFormModalOpen={handleFormModalOpen}
                    handleCancel={handleCancel}
                  />
                );
              })}
            </>
          )}
        </Flex>
      </div>
      <ApplicantForm
        applicationTitle={applicationTitle}
        selectedJobId={selectedJobId}
        handleCancel={handleCancel}
        isFormModalOpen={isFormModalOpen}
        setIsFormModalOpen={setIsFormModalOpen}
        loading={careersLoading}
        isThankYouModalOpen={isThankYouModalOpen}
        setIsThankYouModalOpen={setIsThankYouModalOpen}
        setIsFormSubmissionErrorModalOpen={setIsFormSubmissionErrorModalOpen}
      />
      <Modal
        centered
        open={isThankYouModalOpen}
        width={400}
        onCancel={closeThankYouModal}
        closeIcon={
          <FontAwesomeIcon icon={faCircleXmark} style={{ fontSize: 20 }} />
        }
        footer={null}
        mask={false}
      >
        <div className="ml-2 mb-2 mt-4 flex flex-wrap sm:flex-column justify-center">
          <Image
            src={"/hearth.svg"}
            width={105}
            className="justify-center"
            height={105}
            alt="hearth emoji"
            draggable={false}
          />
        </div>
        <div className="ml-2 mb-6 flex gap-[17.5px] flex-wrap sm:flex-column justify-center">
          <Typography
            variant="heading5"
            classname="text-main-deepBlue text-center sm:items-center xl:text-start"
          >
            {"Thank you!"}
          </Typography>
          <Typography
            variant="title6"
            classname="w-[264px] text-main-deepBlue text-center sm:items-center xl:text-center"
          >
            {
              "Thank you for sending us your message. We will get back to you as soon as possible."
            }
          </Typography>
          <Button
            typoVariant="title-semi-button"
            endIcon={
              <FontAwesomeIcon
                icon={faCheck}
                style={{ fontSize: 15, paddingBottom: 5 }}
              />
            }
            className="w-full hover:bg-main-hoverOrange sm:w-[206px] h-[45px] shadow-buttonShadow4 pt-1"
            onClick={() => setIsThankYouModalOpen(false)}
          >
            okay
          </Button>
        </div>
      </Modal>
      <Modal
        centered
        open={isFormSubmissionErrorModalOpen}
        width={400}
        onCancel={closeFormSubmissionErrorModal}
        closeIcon={
          <FontAwesomeIcon icon={faCircleXmark} style={{ fontSize: 20 }} />
        }
        footer={null}
        mask={false}
      >
        <div className="ml-[15px] mt-4 flex flex-wrap sm:flex-column justify-center">
          <Image
            src={"/hearth.svg"}
            width={105}
            className="justify-center"
            height={105}
            alt="hearth emoji"
            draggable={false}
          />
        </div>
        <div className=" mb-2 flex gap-[17.5px] flex-wrap sm:flex-column justify-center">
          <Typography
            variant="heading5"
            classname="text-main-deepBlue text-center sm:items-center xl:text-start"
          >
            {"Ohho!"}
          </Typography>
          <Typography
            variant="title6"
            classname="w-[264px] text-main-deepBlue text-center sm:items-center xl:text-center"
          >
            {
              "Something went wrong when submitting your application. You can try again or contact us at the given email. We will reach you shortly. Thank you!"
            }
          </Typography>
        </div>

        <div className="ml-2 mb-2 gap-[5px] flex flex-row justify-between">
          <Typography
            variant="heading5"
            classname="text-main-deepBlue text-center pt-6"
          >
            {"Email"}
          </Typography>
          {show === false ? (
            <Typography
              variant="label1"
              classname="text-main-orange text-center mt-7"
            >
              {copySuccess}
            </Typography>
          ) : null}
        </div>
        <div className="my-4 flex gap-[5px] flex-col">
          <div className="h-[45px] bg-main-lightestBlue rounded-[23px] border-[1px] border-main-lightBlue justify-between pr-3 flex items-center">
            <Typography variant="title4" classname="text-main-deepBlue pl-5">
              {"hello@airlystudio.com"}
            </Typography>

            <FontAwesomeIcon
              onClick={() => {
                copyToClipBoard("hello@airlystudio.com"),
                  setTimeout(() => {
                    setShow(true);
                  }, 1500),
                  setShow(false);
              }}
              icon={faCopy}
              style={{ fontSize: 20, color: "#f97066", cursor: "pointer" }}
            />
          </div>
        </div>
        <div className="flex justify-end">
          <Button
            typoVariant="title-semi-button"
            endIcon={
              <FontAwesomeIcon
                icon={faCheck}
                style={{ fontSize: 15, paddingBottom: 5 }}
              />
            }
            className=" hover:bg-main-hoverOrange w-full h-[45px] shadow-buttonShadow4 pt-2"
            onClick={() => setIsFormSubmissionErrorModalOpen(false)}
          >
            okay
          </Button>
        </div>
      </Modal>
    </Canvas>
  );
};

export default CareersSection;
