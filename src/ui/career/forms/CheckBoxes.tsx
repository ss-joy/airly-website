import React, { HTMLAttributes } from "react";
import FormErrorMsg from "./FormErrorMsg";
import {
  type Control,
  Controller,
  type FieldErrors,
  type FieldValues,
} from "react-hook-form";
import { Checkbox } from "antd";
import { Flex } from "components/flex";
import { Typography } from "components";
import { type Rules } from "types/formBuilder.types";
type CheckboxOptionsList = { id: number; optionName: string }[];

type CheckBoxesProps = {
  checkboxOptionsList: CheckboxOptionsList;
  control: Control<FieldValues, any>;
  errors: FieldErrors<FieldValues>;
  extaInfoInLabel?: string;
  className?: HTMLAttributes<HTMLInputElement>["className"];
  rules?: Rules;
  inputName: string;
  inputNameForFieldControl: string;
};

const CheckBoxes = ({
  control,
  errors,
  checkboxOptionsList,
  className,
  extaInfoInLabel,
  rules,
  inputName,
  inputNameForFieldControl,
}: CheckBoxesProps) => {
  const inputHasErrorClass =
    "h-[45px]  text-main-modalTitle uppercase font-semibold border-2 border-main-orange";

  const inputHasNoErrorClass =
    "h-[45px]  text-main-modalTitle uppercase font-semibold border-main-textBox";

  const optionsList = checkboxOptionsList.map((data) => ({
    label: data.optionName,
    value: data.optionName,
  }));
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
          <Checkbox.Group
            className="flex flex-col [&_.ant-checkbox-wrapper]:ml-0"
            options={optionsList}
            defaultValue={["Apple"]}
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

export default CheckBoxes;
