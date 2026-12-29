import React, { HTMLAttributes } from "react";
import { TimePicker } from "antd";
import {
  type Control,
  Controller,
  type FieldErrors,
  type FieldValues,
} from "react-hook-form";
import FormErrorMsg from "./FormErrorMsg";
import { Flex } from "components/flex";
import { Typography } from "components";
import { type Rules } from "types/formBuilder.types";
type TimePickerFieldProps = {
  inputName: string;
  errors: FieldErrors<FieldValues>;
  extaInfoInLabel?: string;
  className?: HTMLAttributes<HTMLInputElement>["className"];
  rules?: Rules;
  control: Control<FieldValues, any>;
  inputNameForFieldControl: string;
  placeholder: string;
};

const TimePickerField = ({
  control,
  errors,
  inputName,
  className,
  extaInfoInLabel,
  rules,
  inputNameForFieldControl,
  placeholder,
}: TimePickerFieldProps) => {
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
          <TimePicker
            use12Hours
            format="h:mm a"
            className="w-full"
            placeholder={placeholder}
            {...field}
          />
        )}
      />
      {errors[`${inputNameForFieldControl}`] ? (
        <FormErrorMsg
          errMessage={errors[`${inputNameForFieldControl}`]?.message as string}
        />
      ) : null}
    </div>
  );
};

export default TimePickerField;
