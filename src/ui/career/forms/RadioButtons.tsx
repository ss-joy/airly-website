import { Radio } from "antd";
import React, { Fragment, HTMLAttributes } from "react";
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

type RadioOptionsList = { id: number; optionName: string }[];

export type RadioButtonsProps = {
  radioOptionsList: RadioOptionsList;
  control: Control<FieldValues, any>;
  inputName: string;
  errors: FieldErrors<FieldValues>;
  extaInfoInLabel?: string;
  className?: HTMLAttributes<HTMLInputElement>["className"];
  rules?: Rules;
  inputNameForFieldControl: string;
};

const RadioButtons = ({
  radioOptionsList,
  control,
  inputName,
  errors,
  className,
  rules,
  inputNameForFieldControl,
  extaInfoInLabel,
}: RadioButtonsProps) => {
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

  const inputHasErrorClass =
    "h-[45px]  text-main-modalTitle uppercase font-semibold border-2 border-main-orange";

  const inputHasNoErrorClass =
    "h-[45px]  text-main-modalTitle uppercase font-semibold border-main-textBox";

  return (
    <div>
      {extaInfoInLabel ? inputLabelWithExtraInfo : inputLabel}

      <Controller
        name={inputNameForFieldControl}
        control={control}
        rules={rules}
        render={({ field }) => (
          <Radio.Group {...field}>
            {radioOptionsList.map((radioOption, index) => (
              <Fragment key={index}>
                <Radio key={radioOption.id} value={radioOption.optionName}>
                  {radioOption.optionName}
                </Radio>
                <br />
              </Fragment>
            ))}
          </Radio.Group>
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

export default RadioButtons;
