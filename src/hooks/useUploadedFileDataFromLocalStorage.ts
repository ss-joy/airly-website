import { useEffect, useState } from "react";

export type UploadedFileInfo = {
  originalCvFileName: string;
  cvFilePath: string;
};

function getInitialState(localStorageKeyName: string): UploadedFileInfo | null {
  const fileIsUploaded = localStorage.getItem(localStorageKeyName);
  const parsedFileData: UploadedFileInfo | null = fileIsUploaded
    ? JSON.parse(fileIsUploaded)
    : null;
  return parsedFileData;
}

export default function useUploadedFileDataFromLocalStorage(
  localStorageKeyName: string
) {
  const [uploadedFileData, setUploadedFileData] =
    useState<UploadedFileInfo | null>(() =>
      getInitialState(localStorageKeyName)
    );

  function resetCurrentFile() {
    setUploadedFileData(null);
    localStorage.removeItem(localStorageKeyName);
  }

  function saveNewUploadedFile(newfileData: UploadedFileInfo) {
    localStorage.setItem(localStorageKeyName, JSON.stringify(newfileData));
  }

  return {
    uploadedFileData,
    setUploadedFileData,
    resetCurrentFile,
    saveNewUploadedFile,
  };
}
