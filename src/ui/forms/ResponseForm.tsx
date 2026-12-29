import { submitForm } from "actions/forms.action";
import { Modal } from "antd";
import { Button, CrossIcon, Typography } from "components";
import { FlexColumn } from "components/flex";
import Spinner from "components/spinner";
import { ChevronRight } from "icons";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "store/hooks";
import FormInputWithLabel from "ui/career/forms/FormInputWithLabel";
import { emailRequiredRule, getRequiredRule } from "utils/form";
import { DevTool } from "@hookform/devtools";

import type { Form } from "reducers/forms.reducer";
import FormTextAreaWithLabel from "ui/career/forms/FormTextAreaWithLabel";
import RadioButtons from "ui/career/forms/RadioButtons";
import CheckBoxes from "ui/career/forms/CheckBoxes";
import DatePickerField from "ui/career/forms/DatePickerField";
import TimePickerField from "ui/career/forms/TimePickerField";
import { useRef } from "react";
import GeneralFileUpload, {
  FileUploadRef,
} from "ui/career/forms/GeneralFileUpload";

const ResponseForm = ({
  form,
  formId,
  isLoading,
}: {
  form: Form;
  formId: string | undefined;
  isLoading: boolean;
}) => {
  const dispatch = useAppDispatch();
  const {
    control,
    handleSubmit,
    reset,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    mode: "all",
    shouldFocusError: true,
  });
  // console.log(watch());
  // console.log(errors);
  function generateInputFieldName(fieldId: number) {
    return `airly-forms-${fieldId}`;
  }

  const clearUploadedFileInfoRef = useRef<FileUploadRef>(null);

  const onSubmit = async (data: Record<PropertyKey, any>) => {
    try {
      data = Object.entries(data).map(([key, value]) => {
        return {
          fieldResponse: value
            ? Array.isArray(value)
              ? JSON.stringify(value)
              : value
            : "",
          fieldId: key.split("-").pop(),
        };
      });

      dispatch(
        submitForm({
          formId: formId,
          formResponseData: data,
        })
      );

      reset();

      // Clear uploaded file info if exists
      if (clearUploadedFileInfoRef.current) {
        clearUploadedFileInfoRef.current.clearFile();
      }
    } catch (error) {
      console.log(error);
    }
  };
  if (!formId) return <div>Loading...</div>;
  return (
    <div>
      <Modal
        closable={false}
        centered
        open={true}
        width={600}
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
            {"Airly Form"}
          </Typography>
        </div>
        <div className="mb-10 flex gap-[17.5px] flex-wrap sm:flex-row">
          <Typography
            variant="heading5"
            classname="text-main-deepBlue text-start"
          >
            {form?.formTitle}
          </Typography>
        </div>
        <FlexColumn className="gap-6 mx-1">
          {form?.formFields?.map((ff) => {
            if (ff.fieldType === "textarea") {
              return (
                <FormTextAreaWithLabel
                  key={ff.fieldId}
                  control={control}
                  errors={errors}
                  placeholder={ff.placeholder}
                  inputNameForFieldControl={generateInputFieldName(ff.fieldId)}
                  inputName={ff.fieldName}
                  label={ff.fieldName}
                  extaInfoInLabel={ff.optionalText ? ff.optionalText : ""}
                  rules={ff.required ? getRequiredRule(ff.fieldName) : {}}
                />
              );
            } else if (ff.fieldType === "radio") {
              return (
                <RadioButtons
                  key={ff.fieldId}
                  radioOptionsList={ff.radioOptionsList}
                  control={control}
                  inputNameForFieldControl={generateInputFieldName(ff.fieldId)}
                  inputName={ff.fieldName}
                  errors={errors}
                  rules={ff.required ? getRequiredRule(ff.fieldName) : {}}
                  extaInfoInLabel={ff.optionalText}
                />
              );
            } else if (ff.fieldType === "checkbox") {
              return (
                <CheckBoxes
                  key={ff.fieldId}
                  inputNameForFieldControl={generateInputFieldName(ff.fieldId)}
                  inputName={ff.fieldName}
                  control={control}
                  checkboxOptionsList={ff.checkboxOptionsList}
                  errors={errors}
                  rules={ff.required ? getRequiredRule(ff.fieldName) : {}}
                  extaInfoInLabel={ff.optionalText}
                />
              );
            } else if (ff.fieldType === "date") {
              return (
                <DatePickerField
                  key={ff.fieldId}
                  control={control}
                  inputNameForFieldControl={generateInputFieldName(ff.fieldId)}
                  inputName={ff.fieldName}
                  errors={errors}
                  className=""
                  placeholder={ff.placeholder}
                  extaInfoInLabel={ff.optionalText}
                  rules={ff.required ? getRequiredRule(ff.fieldName) : {}}
                />
              );
            } else if (ff.fieldType === "time") {
              return (
                <TimePickerField
                  control={control}
                  errors={errors}
                  inputNameForFieldControl={generateInputFieldName(ff.fieldId)}
                  inputName={ff.fieldName}
                  className=""
                  placeholder={ff.placeholder}
                  extaInfoInLabel={ff.optionalText}
                  key={ff.fieldId}
                  rules={ff.required ? getRequiredRule(ff.fieldName) : {}}
                />
              );
            } else if (ff.fieldType === "file") {
              return (
                <GeneralFileUpload
                  key={ff.fieldId}
                  fieldId={ff.fieldId}
                  formId={formId}
                  inputName={ff.fieldName}
                  extaInfoInLabel={ff.optionalText}
                  ref={clearUploadedFileInfoRef}
                  control={control}
                  inputNameForFieldControl={generateInputFieldName(ff.fieldId)}
                  setValue={setValue}
                  rules={ff.required ? getRequiredRule(ff.fieldName) : {}}
                  errors={errors}
                />
              );
            } else
              return (
                <FormInputWithLabel
                  key={ff.fieldId}
                  control={control}
                  inputNameForFieldControl={generateInputFieldName(ff.fieldId)}
                  inputName={ff.fieldName}
                  label={ff.fieldName}
                  placeholder={ff.placeholder}
                  errors={errors}
                  extaInfoInLabel={ff.optionalText ? ff.optionalText : ""}
                  type={ff.fieldType}
                  rules={
                    ff.fieldType === "email"
                      ? emailRequiredRule
                      : ff.required
                      ? getRequiredRule(ff.fieldName)
                      : {}
                  }
                />
              );
          })}
        </FlexColumn>
        {/* For dev only */}
        <DevTool control={control} />
      </Modal>
    </div>
  );
};

export default ResponseForm;
