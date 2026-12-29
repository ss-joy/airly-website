/**
 * used for airly forms
 */

import { CloudUploadIcon, Typography } from "components";
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useDropzone } from "react-dropzone";
import { Flex } from "components/flex";
import FileUploadProgressBar from "./FileUploadProgressBar";
import axios, { CanceledError } from "axios";
import { bytesToMb } from "utils";
import {
  localStorageFileUploadKey,
  MAX_FILE_SIZE,
} from "../../../constants/index";
import { API } from "../../../../urlConfig";
import FileView from "./FileView";
import {
  type Control,
  Controller,
  type FieldErrors,
  type FieldValues,
  type UseFormSetValue,
} from "react-hook-form";
import { type Rules } from "types/formBuilder.types";
import FormErrorMsg from "./FormErrorMsg";

type FileUploadProps = {
  formId: string;
  fieldId: number;
  extaInfoInLabel?: string;
  inputName: string;
  control: Control<FieldValues, any>;
  inputNameForFieldControl: string;
  setValue: UseFormSetValue<FieldValues>;
  rules?: Rules;
  errors: FieldErrors<FieldValues>;
};

export type UploadedFileInfo = {
  originalFileName: string;
  fileId: number;
  savedFileName: string;
};

export type FileUploadRef = {
  clearFile: () => void;
};

const GeneralFileUpload = (
  {
    formId,
    fieldId,
    inputName,
    extaInfoInLabel,
    inputNameForFieldControl,
    control,
    setValue,
    rules,
    errors,
  }: FileUploadProps,
  ref: React.Ref<FileUploadRef>
) => {
  const uploadedFileExists = localStorage.getItem(localStorageFileUploadKey);
  const [uploadedFileInfo, setUploadedFileInfo] =
    useState<UploadedFileInfo | null>(() =>
      uploadedFileExists ? JSON.parse(uploadedFileExists) : null
    );

  const [fileUploadProgess, setFileUploadProgess] = useState<number>(0);
  const abortControllerRef = useRef<AbortController>();

  const uploadFile = useCallback(
    async (file: File) => {
      try {
        if (!file) {
          console.log("file is missing");
          return;
        }
        if (!formId || !fieldId) {
          console.log("form id not found");
          return;
        }

        abortControllerRef.current = new AbortController();
        const formData = new FormData();
        formData.append("airly-form-file-upload", file);
        formData.append("formId", formId);
        formData.append("fieldId", fieldId.toString());

        const response = await axios.post(
          `${API}form-builder/response/file-uploads`,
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
          const { fileId, originalFileName, savedFileName } = response.data;
          const data = { fileId, originalFileName, savedFileName };
          setFileUploadProgess(0);
          localStorage.removeItem(localStorageFileUploadKey);
          localStorage.setItem(localStorageFileUploadKey, JSON.stringify(data));
          setUploadedFileInfo(data);
          setValue(inputNameForFieldControl, savedFileName);
        }
      } catch (error) {
        if (error instanceof CanceledError) {
          setFileUploadProgess(0);
          console.log(error);
        }
      }
    },
    [fieldId, formId, setValue, inputNameForFieldControl]
  );

  const clearUploadedFileInfo = useCallback(() => {
    localStorage.removeItem(localStorageFileUploadKey);
    setUploadedFileInfo(null);
    setValue(inputNameForFieldControl, "");
  }, [inputNameForFieldControl, setValue]);

  // Expose clearUploadedFileInfo method through ref
  useImperativeHandle(ref, () => ({
    clearFile: clearUploadedFileInfo,
  }));

  const deleteFile = useCallback(async () => {
    try {
      if (!uploadedFileInfo) {
        console.log("uploaded file info not found");
        return;
      }
      const { fileId } = uploadedFileInfo;

      await axios.delete(
        `${API}form-builder/response/file-uploads/delete?fileId=${fileId}`
      );
      clearUploadedFileInfo();
    } catch (error) {
      console.log("Error while deleting file:", error);
    }
  }, [uploadedFileInfo, clearUploadedFileInfo]);

  const cancelFileUpload = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setFileUploadProgess(0);
    }
  }, []);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length !== 1) return;
      if (bytesToMb(acceptedFiles[0].size) <= MAX_FILE_SIZE) {
        uploadFile(acceptedFiles[0]);
      }
    },
    [uploadFile]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    maxFiles: 1,
  });

  const inputHasErrorClass =
    "h-[45px]  text-main-modalTitle uppercase font-semibold border-2 border-main-orange";

  const inputHasNoErrorClass =
    "h-[45px]  text-main-modalTitle uppercase font-semibold border-main-textBox";

  const inputLabel = (
    <Flex className="justify-between">
      <Typography
        variant="title3"
        classname="text-main-blue text-start uppercase"
      >
        {inputName}
      </Typography>
    </Flex>
  );

  const inputLabelWithExtraInfo = (
    <Flex className="gap-2">
      <Typography
        variant="title3"
        classname="text-main-blue text-start uppercase"
      >
        {inputName}
      </Typography>
      <Typography
        variant="title3"
        classname="text-main-modalTitleSecond text-start uppercase"
      >
        {extaInfoInLabel}
      </Typography>
    </Flex>
  );
  return (
    <div>
      {extaInfoInLabel ? inputLabelWithExtraInfo : inputLabel}

      <Controller
        name={inputNameForFieldControl}
        control={control}
        rules={rules}
        render={({ field }) => (
          <input
            type="hidden"
            {...field}
            value={uploadedFileInfo?.savedFileName || ""}
          />
        )}
      />

      {/* cv file progressbar part  */}
      {fileUploadProgess || uploadedFileInfo ? (
        <Flex className="items-center flex-col sm:flex-row justify-between gap-3 py-3 my-3 px-[26px] rounded-[23px] bg-[#ECEFF5]">
          <FileView
            handleClick={deleteFile}
            uploadedFileInfo={uploadedFileInfo}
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
      {!uploadedFileInfo ? (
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
            Drag and Drop File here{" "}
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
      {errors[`${inputNameForFieldControl}`] ? (
        <FormErrorMsg
          errMessage={errors[`${inputNameForFieldControl}`]?.message as string}
        />
      ) : null}

      {/* {fileSizeIsTooBig ? (
        <Typography variant="title" classname="text-[#F97066] font-sans">
          Your File should not be larger than 50MB.
        </Typography>
      ) : null} */}
    </div>
  );
};

export default forwardRef(GeneralFileUpload);
