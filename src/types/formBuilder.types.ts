import { type FieldValues, type RegisterOptions } from "react-hook-form";

/**
 * The type for rules prop for the Controller component from react-hook-form.
 * It's extracted from that component. Not hard coded.
 */
export type Rules =
  | Omit<
      RegisterOptions<FieldValues, string>,
      "disabled" | "valueAsNumber" | "valueAsDate" | "setValueAs"
    >
  | undefined;
