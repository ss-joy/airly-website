import { CloudUploadIcon, TrashIcon, Typography } from "components";
import React, {
  forwardRef,
  useCallback,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { useDropzone } from "react-dropzone";
import ShowCv from "./ShowCv";
import { Flex } from "components/flex";
import FileUploadProgressBar from "./FileUploadProgressBar";
import useFileWithFileSizeLimit from "hooks/useFileWithFileSizeLimit";
import axios, { CanceledError } from "axios";
import useUploadedFileDataFromLocalStorage from "hooks/useUploadedFileDataFromLocalStorage";
import { bytesToMb } from "utils";
import { expiryTime, MAX_FILE_SIZE } from "../../../constants/index";
import { API } from "../../../../urlConfig";

type FileUploadProps = {
  formId: string;
  fieldId: number;
  extaInfoInLabel?: string;
  inputName: string;
};

export type FileUploadRef = {
  clearFile: () => void;
};

const FileUpload = (
  { formId, fieldId, inputName, extaInfoInLabel }: FileUploadProps,
  ref: React.Ref<FileUploadRef>
) => {
  //   const [isLoading, setIsLoading] = useState(false);
  const [fileUploadProgess, setFileUploadProgess] = useState<number>(0);

  const {
    uploadedFileData: uploadedCvFile,
    setUploadedFileData: setOldUploadedCvFile,
  } = useUploadedFileDataFromLocalStorage("uploaded-airly-form-File");

  const {
    file: cvFile,
    setFile: setCvFile,
    fileSizeIsTooBig,
  } = useFileWithFileSizeLimit(MAX_FILE_SIZE);

  const abortControllerRef = useRef<AbortController>();

  const uploadFile = useCallback(
    async (cv: File) => {
      try {
        if (!cv || cv.type !== "application/pdf") {
          console.log("file type has to be of pdf type");
          return;
        }
        if (!formId || !fieldId) {
          console.log("form id not found");
          return;
        }

        abortControllerRef.current = new AbortController();
        console.log(cv);
        const formData = new FormData();
        formData.append("airly-form-file", cv);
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
        console.log(response);
        if (response.status === 201) {
          setCvFile(null);
          setFileUploadProgess(0);
          localStorage.removeItem("uploaded-airly-form-File");

          const uploadedCvFileData = {
            originalCvFileName: response.data.uploadedFileName,
            fileId: response.data.fileId,
            expiryTime: expiryTime,
          };

          localStorage.setItem(
            "uploaded-airly-form-File",
            JSON.stringify(uploadedCvFileData)
          );
          localStorage.setItem(
            "uploaded-airly-form-file-response-id",
            response.data.responseId
          );

          localStorage.setItem(
            "uploaded-airly-form-file-field-id",
            fieldId.toString()
          );

          setOldUploadedCvFile(uploadedCvFileData);
        }
      } catch (error) {
        setCvFile(null);
        if (error instanceof CanceledError) setFileUploadProgess(0);
        console.log(error);
      }
    },
    [setCvFile, setOldUploadedCvFile, fieldId, formId]
  );
  //   const dispatch = useAppDispatch();

  const deleteFile = useCallback(() => {
    if (!uploadedCvFile) return;
    const fileInfo = localStorage.getItem("uploaded-airly-form-File");
    const fileId = JSON.parse(fileInfo as string).fileId;

    axios
      .delete(
        `${API}form-builder/response/file-uploads/delete?formId=${formId}&fieldId=${fieldId}&fileId=${fileId}`
      )
      .then((ans) => {
        console.log(ans);
        localStorage.removeItem("uploaded-airly-form-File");
        localStorage.removeItem("uploaded-airly-form-file-response-id");
        setOldUploadedCvFile(null);
      })
      .catch((err) => {
        console.log("deleting uploaded file failed");
        console.log(err);
      });
  }, [uploadedCvFile, setOldUploadedCvFile, fieldId, formId]);

  const cancelFileUpload = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setFileUploadProgess(0);
    }
  }, []);

  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (
        acceptedFiles.length !== 1 ||
        acceptedFiles[0].type !== "application/pdf"
      )
        return;
      setCvFile(acceptedFiles[0]);
      if (bytesToMb(acceptedFiles[0].size) <= MAX_FILE_SIZE) {
        uploadFile(acceptedFiles[0]);
      }
    },
    [setCvFile, uploadFile]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: {
      "application/pdf": [".pdf"],
    },
    maxFiles: 1,
  });

  function clearFile() {
    setOldUploadedCvFile(null);
  }

  useImperativeHandle(ref, () => ({
    clearFile: clearFile,
  }));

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

      {/* cv file progressbar part  */}
      {fileUploadProgess || uploadedCvFile ? (
        <Flex className="items-center flex-col sm:flex-row justify-between gap-3 py-3 my-3 px-[26px] rounded-[23px] bg-[#ECEFF5]">
          <ShowCv
            cvFile={cvFile}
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
      {/* {!uploadedCvFile && !watch("cvLink") ? ( */}
      {!uploadedCvFile ? (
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

      {fileSizeIsTooBig ? (
        <Typography variant="title" classname="text-[#F97066] font-sans">
          Your File should not be larger than 50MB.
        </Typography>
      ) : null}
    </div>
  );
};

export default forwardRef(FileUpload);
