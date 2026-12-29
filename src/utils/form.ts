/**
 * Some predefined rules
 * for validating
 * form inputs in
 * react-hook-form
 */

import { type Rules } from "types/formBuilder.types";
import { z } from "zod";

export function getRequiredRule(fieldName: string) {
  return {
    required: {
      value: true,
      message: `Please enter ${fieldName}.`,
    },
  };
}

export const emailRequiredRule: Rules = {
  required: {
    value: true,
    message: "Please enter your email.",
  },
  validate: (fieldData: string) => {
    const isEmail = z.string().email();
    const { success } = isEmail.safeParse(fieldData);
    return success ? true : "Please enter a valid email";
  },
};
