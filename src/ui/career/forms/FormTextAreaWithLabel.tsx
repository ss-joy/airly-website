import { Typography } from "components";
import { Flex, FlexColumn } from "components/flex";
import React from "react";
import {
  type Control,
  Controller,
  type FieldErrors,
  type FieldValues,
} from "react-hook-form";
import FormErrorMsg from "./FormErrorMsg";
import { Input } from "antd";
import { type Rules } from "types/formBuilder.types";

type FormTextAreaWithLabel = {
  label: string;
  inputName: string;
  errors: FieldErrors<FieldValues>;
  control: Control<FieldValues, any>;
  extaInfoInLabel?: string;
  rules?: Rules;
  inputNameForFieldControl: string;
  placeholder: string;
};

const FormTextAreaWithLabel = ({
  label,
  inputName,
  placeholder,
  errors,
  control,
  extaInfoInLabel,
  inputNameForFieldControl,
  rules = {},
}: FormTextAreaWithLabel) => {
  const inputHasErrorClass =
    "h-[45px] bg-main-textBox text-main-modalTitle rounded-[23px] pl-3 pr-3 font-semibold border-2 border-main-orange";

  const inputHasNoErrorClass =
    "h-[45px] bg-main-textBox text-main-modalTitle rounded-[23px] pl-3 pr-3 font-semibold border-main-textBox";

  const inputLabel = (
    <Flex className="justify-between">
      <Typography
        variant="title3"
        classname="text-main-blue text-start uppercase"
      >
        {label}
      </Typography>
    </Flex>
  );

  const inputLabelWithExtraInfo = (
    <Flex className="gap-2">
      <Typography variant="title3" classname="text-main-blue text-start">
        {label}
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
    <FlexColumn className="gap-[10px]">
      {extaInfoInLabel ? inputLabelWithExtraInfo : inputLabel}
      <Controller
        name={inputNameForFieldControl}
        control={control}
        rules={rules}
        render={({ field }) => (
          <Input.TextArea
            {...field}
            autoComplete="off"
            autoSize={{ minRows: 7, maxRows: 7 }}
            id="additionalDetails"
            placeholder={placeholder}
            className={`${inputHasNoErrorClass} text-base !px-[21px] !py-[14px] !font-medium font-sans focus:border-[rgba(1,62,136,0.50)]`}
          />
        )}
      />
      {errors[`${inputNameForFieldControl}`] ? (
        <FormErrorMsg
          errMessage={errors[`${inputNameForFieldControl}`]?.message as string}
        />
      ) : null}
    </FlexColumn>
  );
};

export default FormTextAreaWithLabel;
