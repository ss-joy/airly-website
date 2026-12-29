import { Input, Modal } from "antd";
import { ChevronRight } from "icons";
import {
  Button,
  CloudUploadIcon,
  CrossIcon,
  PdfIcon,
  TrashIconRed,
  Typography,
} from "components";
import { Flex, FlexColumn } from "components/flex";
import Spinner from "components/spinner";
import { useDropzone } from "react-dropzone";
import { useCallback, useEffect, useRef, useState } from "react";

import { useForm } from "react-hook-form";
import { DevTool } from "@hookform/devtools";

import axios, { CanceledError } from "axios";
import { API } from "../../../../urlConfig";
import { deleteCvById, getCareerForm } from "actions/careers.action";
import { bytesToMb } from "utils";
import {
  careerFileUplaodLocalStorageKey,
  expiryTime,
  MAX_FILE_SIZE,
} from "../../../constants";
import useUploadedFileDataFromLocalStorage from "hooks/useUploadedFileDataFromLocalStorage";
import useFileWithFileSizeLimit from "hooks/useFileWithFileSizeLimit";
import FormInputWithLabel from "./FormInputWithLabel";
import FormTextAreaWithLabel from "./FormTextAreaWithLabel";
import FileUploadProgressBar from "./FileUploadProgressBar";
import ShowCv from "./ShowCv";
import { useAppDispatch, useAppSelector } from "store/hooks";
import { emailRequiredRule, getRequiredRule } from "utils/form";

type ApplicantFormProps = {
  handleCancel: () => void;
  isFormModalOpen: boolean;
  applicationTitle: string;
  selectedJobId: number | null;
  loading: boolean;
  setIsFormModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isThankYouModalOpen: boolean;
  setIsThankYouModalOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setIsFormSubmissionErrorModalOpen: React.Dispatch<
    React.SetStateAction<boolean>
  >;
};

type FormData = {
  name: string;
  country: string;
  email: string;
  phone?: string;
  cvLink: string;
  additionalDetails: string;
  portfolioLink: string;
};

const ApplicantForm = ({
  isFormModalOpen,
  handleCancel,
  applicationTitle,
  selectedJobId,
  loading,
  setIsFormModalOpen,
  setIsThankYouModalOpen,
  setIsFormSubmissionErrorModalOpen,
}: ApplicantFormProps) => {
  const {
    uploadedFileData: uploadedCvFile,
    setUploadedFileData: setOldUploadedCvFile,
    saveNewUploadedFile,
    resetCurrentFile,
  } = useUploadedFileDataFromLocalStorage(careerFileUplaodLocalStorageKey);

  const {
    control,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    mode: "onChange",
    shouldFocusError: true,
    criteriaMode: "all",
  });

  const [isLoading, setIsLoading] = useState(false);

  const dispatch = useAppDispatch();

  const [fileUploadProgess, setFileUploadProgess] = useState<number>(0);

  const abortControllerRef = useRef<AbortController>();

  const uploadFile = useCallback(
    async (cv: File) => {
      try {
        if (!cv || cv.type !== "application/pdf")
          throw new Error("A pdf cv file is not found");
        if (!selectedJobId) throw new Error("No job is found");

        abortControllerRef.current = new AbortController();

        const formData = new FormData();
        formData.append("cv", cv);
        formData.append("jobId", selectedJobId.toString());

        const response = await axios.post(
          `${API}careers/response/cv`,
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
            onUploadProgress: ({ loaded, total }) => {
              if (total) {
                const progress = (loaded / total) * 100;
                setFileUploadProgess(progress);
              }
            },
            signal: abortControllerRef.current.signal,
          }
        );
        if (response.status === 201) {
          // setCvFile(null);
          setFileUploadProgess(0);

          const uploadedCvFileData = {
            originalCvFileName: response.data.originalCvFileName,
            cvFilePath: response.data.cvFilePath,
          };
          saveNewUploadedFile({
            originalCvFileName: response.data.originalCvFileName,
            cvFilePath: response.data.cvFilePath,
          });

          setOldUploadedCvFile(uploadedCvFileData);
        }
      } catch (error) {
        // setCvFile(null);
        if (error instanceof CanceledError) setFileUploadProgess(0);
        console.log(error);
      }
    },
    [
      ,
      // setCvFile
      selectedJobId,
      setOldUploadedCvFile,
      saveNewUploadedFile,
    ]
  );

  const deleteFile = useCallback(() => {
    console.log("uploadedCvFile?.cvFilePath", uploadedCvFile?.cvFilePath);
    if (!uploadedCvFile?.cvFilePath) return;
    //@ts-ignore
    dispatch(deleteCvById(uploadedCvFile?.cvFilePath)).then(() => {
      resetCurrentFile();
    });
  }, [dispatch, uploadedCvFile, resetCurrentFile]);

  const cancelFileUpload = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setFileUploadProgess(0);
    }
  }, []);

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    try {
      const response = await axios.post(`${API}careers/response`, {
        ...data,
        selectedJobId,
        cvLink: data.cvLink,
        cvFilePath: uploadedCvFile?.cvFilePath
          ? uploadedCvFile?.cvFilePath
          : null,
      });
      if (response.status === 201) {
        setIsLoading(false);
        resetCurrentFile();
        reset();
        setIsFormModalOpen(false);
        setIsThankYouModalOpen(true);
      }
    } catch (error) {
      setIsLoading(false);
      setIsFormModalOpen(false);
      setIsFormSubmissionErrorModalOpen(true);
      reset();

      console.log(error);
    }
  };

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (
        acceptedFiles.length !== 1 ||
        acceptedFiles[0].type !== "application/pdf"
      )
        return;
      // setCvFile(acceptedFiles[0]);
      if (bytesToMb(acceptedFiles[0].size) <= MAX_FILE_SIZE) {
        uploadFile(acceptedFiles[0]);
      }
    },
    [
      // setCvFile,
      uploadFile,
    ]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
  });

  return (
    <Modal
      centered
      open={isFormModalOpen}
      width={600}
      onCancel={handleCancel}
      closeIcon={<CrossIcon width={25} height={25} />}
      style={{
        marginTop: "103px",
        marginBottom: "103px",
      }}
      mask={false}
      footer={
        <Button
          typoVariant="title-semi-button"
          endIcon={<ChevronRight className="fill-white -mt-1" />}
          className="w-full hover:bg-main-hoverOrange h-[45px] uppercase shadow-buttonShadow4 pt-1"
          onClick={handleSubmit(onSubmit)}
        >
          {isLoading ? <Spinner /> : "SUBMIT APPLICATION"}
        </Button>
      }
    >
      <div className="mb-2 flex gap-[17.5px] flex-wrap sm:flex-row">
        <Typography
          variant="body"
          classname="text-main-deepBlue text-center pt-6 uppercase"
        >
          {"JOB APPLICATION"}
        </Typography>
      </div>
      <div className="mb-10 flex gap-[17.5px] flex-wrap sm:flex-row">
        <Typography
          variant="heading5"
          classname="text-main-deepBlue text-start"
        >
          {applicationTitle}
        </Typography>
      </div>
      {/* form */}
      <FlexColumn className="gap-6 mx-1">
        <FormInputWithLabel
          inputNameForFieldControl="name"
          //@ts-ignore
          control={control}
          inputName="name"
          label="YOUR NAME"
          errors={errors}
          rules={getRequiredRule("name")}
        />

        <FormInputWithLabel
          inputNameForFieldControl="country"
          //@ts-ignore
          control={control}
          errors={errors}
          inputName="country"
          label="COUNTRY"
          rules={getRequiredRule("country")}
        />

        <FormInputWithLabel
          inputNameForFieldControl="email"
          //@ts-ignore
          control={control}
          errors={errors}
          inputName="email"
          label="EMAIL"
          rules={emailRequiredRule}
        />

        <FormInputWithLabel
          inputNameForFieldControl="phone"
          //@ts-ignore
          control={control}
          errors={errors}
          inputName="phone"
          label="PHONE"
          extaInfoInLabel="(OPTIONAL)"
        />

        <FormInputWithLabel
          inputNameForFieldControl="portfolioLink"
          //@ts-ignore
          control={control}
          errors={errors}
          inputName="portfolioLink"
          label="PORTFOLIO LINK"
          extaInfoInLabel="(Behance, github or personal website)"
          rules={getRequiredRule("portfolio links")}
        />

        {/* cv Link part  */}

        {!uploadedCvFile ? (
          <FormInputWithLabel
            inputNameForFieldControl="cvLink"
            //@ts-ignore
            control={control}
            errors={errors}
            inputName="cvLink"
            label="CV"
            extaInfoInLabel="(Paste DROPBOX or GOOGLE DRIVE LINK OR UPLOAD FILE)"
            rules={{
              validate: (fieldData: string) => {
                if (
                  (fieldData === "" || fieldData === undefined) &&
                  !uploadedCvFile
                ) {
                  return "Please enter your CV Link.";
                }
                return true;
              },
            }}
          />
        ) : null}

        {/* cv file progressbar part  */}
        {fileUploadProgess || uploadedCvFile ? (
          <Flex className="items-center flex-col sm:flex-row justify-between gap-3 py-3 px-[26px] rounded-[23px] bg-[#ECEFF5]">
            <ShowCv
              handleClick={deleteFile}
              uploadedFileInfo={uploadedCvFile}
            />

            {fileUploadProgess ? (
              <FileUploadProgressBar
                fileUploadProgess={fileUploadProgess}
                handleClick={cancelFileUpload}
              />
            ) : null}
          </Flex>
        ) : null}

        {/* cv file dnd part  */}
        {!uploadedCvFile && !watch("cvLink") ? (
          <div
            {...getRootProps()}
            className="hover:cursor-pointer flex flex-col w-full mx-auto custom-dashed-borders items-center border-dashed py-[26px] gap-[19px] rounded-xl bg-[rgba(236,239,245,0.50)]"
          >
            <CloudUploadIcon width={32} height={25} />
            <input {...getInputProps()} />
            <Typography
              variant="label3"
              classname="!font-normal text-[#012859] font-sans"
            >
              Drag and Drop PDF here{" "}
              <Typography
                variant="label3"
                classname="!font-normal text-[#6C768B] font-sans"
              >
                or
              </Typography>{" "}
              <Typography
                variant="label3"
                classname="!font-bold text-[#012859] underline font-sans"
              >
                Browse
              </Typography>
            </Typography>
          </div>
        ) : null}

        <FormTextAreaWithLabel
          inputNameForFieldControl="additionalDetails"
          //@ts-ignore
          control={control}
          errors={errors}
          inputName="additionalDetails"
          label="ADDITIONAL DETAILS"
          extaInfoInLabel="(Optional)"
        />
      </FlexColumn>
      {/* For dev only */}
      {/* <DevTool control={control} /> */}
    </Modal>
  );
};

export default ApplicantForm;
