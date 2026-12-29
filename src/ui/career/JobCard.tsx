import { Button, Typography } from "components";
import { Flex, FlexColumn } from "components/flex";
import { LocationBlue } from "icons";
import React, { Dispatch, useState } from "react";
import JobDescription from "./JobDescription";
import JobPreview from "./JobPreview";
import { Career } from "reducers/careers.reducer";

type JobCardProps = {
  careerData: Career;
  setApplicationTitle: Dispatch<React.SetStateAction<string>>;
  setSelectedJobId: React.Dispatch<React.SetStateAction<number | null>>;
  handleFormModalOpen: (title: string, jobId: number) => void;
  handleCancel: () => void;
};

const JobCard = ({
  careerData,
  setApplicationTitle,
  setSelectedJobId,
  handleFormModalOpen,
  handleCancel,
}: JobCardProps) => {
  const [isJobDescModalOpen, setIsJobDescModalOpen] = useState(false);

  const openJobDescModal = () => {
    setIsJobDescModalOpen(true);
  };

  const closeJobDescModal = () => {
    setIsJobDescModalOpen(false);
  };

  return (
    <>
      <JobPreview
        jobId={careerData.jobId}
        setApplicationTitle={setApplicationTitle}
        setSelectedJobId={setSelectedJobId}
        openJobDescModal={openJobDescModal}
        jobDescription={careerData.jobDescription}
        jobTitle={careerData.jobTitle}
        skills={careerData.skills}
        handleFormModalOpen={handleFormModalOpen}
      />

      <JobDescription
        careerData={careerData}
        isJobDescModalOpen={isJobDescModalOpen}
        closeJobDescModal={closeJobDescModal}
        handleFormModalOpen={handleFormModalOpen}
      />
    </>
  );
};

export default JobCard;
