import { useEffect, useState } from "react";
import { bytesToMb } from "utils";

export default function useFileWithFileSizeLimit(MAX_FILE_SIZE: number) {
  const [file, setFile] = useState<File | null>(null);
  const [fileSizeIsTooBig, setFileSizeIsTooBig] = useState<boolean>(false);

  useEffect(() => {
    if (!file) return;
    if (bytesToMb(file.size) > MAX_FILE_SIZE) {
      setFileSizeIsTooBig(true);
      setFile(null);
    } else {
      setFileSizeIsTooBig(false);
    }
  }, [file, MAX_FILE_SIZE]);

  return { file, fileSizeIsTooBig, setFile };
}
