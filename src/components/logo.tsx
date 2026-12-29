import Image from "next/image";
import airlylogo from "../../public/airly-logo.svg";
import mobileMenu from "../../public/mobileMenu.svg";
import mobileCancel from "../../public/mobileCancel.svg";
import fileUpload from "../../public/file-upload.svg";
import pdfIcon from "../../public/pdf-icon.svg";
import trashIcon from "../../public/trash-icon.svg";
import crossIcon from "../../public/cross.svg";
import cloudUploadIcon from "../../public/cloud-upload.svg"
import trashIconRed from "../../public/trash-icon-red.svg";

import { ImgHTMLAttributes } from "react";

type GlobalIconProps = ImgHTMLAttributes<HTMLImageElement>;

export const AirlyLogo = () => {
  return (
    <Image
      src={airlylogo}
      width={82}
      height={40}
      alt="airly logo"
      className="ml-3"
    />
  );
};

export const MobileMenu = () => {
  return (
    <Image
      src={mobileMenu}
      width={37}
      height={24}
      alt="mobile menu"
      className="mr-3"
    />
  );
};

export const MobileCancel = () => {
  return (
    <Image
      src={mobileCancel}
      width={37}
      height={24}
      alt="mobile cancel"
      className="mr-3"
    />
  );
};

export const FileUploadIcon = ({
  height,
  width,
  className,
}: GlobalIconProps) => {
  return (
    <Image
      src={fileUpload}
      alt="file upload icon"
      width={width ? +width : undefined}
      height={height ? +height : undefined}
      className={className}
    />
  );
};

export const CloudUploadIcon = ({
  height,
  width,
  className,
}: GlobalIconProps) => {
  return (
    <Image
      src={cloudUploadIcon}
      alt="cloud upload icon"
      width={width ? +width : undefined}
      height={height ? +height : undefined}
      className={className}
    />
  );
};

export const PdfIcon = ({ height, width, className }: GlobalIconProps) => {
  return (
    <Image
      src={pdfIcon}
      alt="pdf file icon"
      width={width ? +width : undefined}
      height={height ? +height : undefined}
      className={className}
    />
  );
};

export const TrashIcon = ({
  height,
  width,
  className,
  ...rest
}: GlobalIconProps) => {
  return (
    <div {...rest}>
      <Image
        src={trashIcon}
        alt="Trash icon"
        width={width ? +width : undefined}
        height={height ? +height : undefined}
        className={className}
      />
    </div>
  );
};


export const TrashIconRed = ({
  height,
  width,
  className,
}: GlobalIconProps) => {
  return (
    
      <Image
        src={trashIconRed}
        alt="Trash icon"
        width={width ? +width : undefined}
        height={height ? +height : undefined}
        className={className}
      />
  );
};


export const CrossIcon = ({
  height,
  width,
  className,
  ...rest
}: GlobalIconProps) => {
  return (
    <div {...rest}>
      <Image
        src={crossIcon}
        alt="Cross icon"
        width={width ? +width : undefined}
        height={height ? +height : undefined}
        className={className}
      />
    </div>
  );
};
