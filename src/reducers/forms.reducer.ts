import { formConstants } from "actions/constants";

export interface RadioOption {
  id: number;
  optionName: string;
}

export interface CheckboxOption {
  id: number;
  optionName: string;
}

export interface FormField {
  fieldId: number;
  fieldType: string;
  fieldName: string;
  required: boolean;
  sortOrder: number;
  optionalText: string | "";
  placeholder: string;
  radioOptionsList: RadioOption[];
  checkboxOptionsList: CheckboxOption[];
}

export interface Form {
  formTitle: string;
  formId: number;
  formFields: FormField[];
}

const initialState: {
  loading: boolean;
  error: any;
  form: Form | null;
} = {
  loading: false,
  form: null,
  error: null,
};

export default function formsReducer(state = initialState, action: any) {
  switch (action.type) {
    case formConstants.GET_FORM_REQUET:
      return { ...state, loading: true };

    case formConstants.GET_FORM_SUCCESS:
      return { ...state, loading: false, form: action.payload };

    case formConstants.GET_FORM_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    case formConstants.SUBMIT_FORM_REQUET:
      return {
        ...state,
        loading: true,
      };

    case formConstants.SUBMIT_FORM_SUCCESS:
      return {
        ...state,
        loading: false,
      };

    case formConstants.SUBMIT_FORM_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
}
