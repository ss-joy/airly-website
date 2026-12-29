import { careerConstants } from "actions/constants";

export interface CareerForm {
  formTitle: string;
  formId: number;
  formFields: [
    {
      fieldId: number;
      fieldType: string;
      fieldName: string;
      required: boolean;
      sortOrder: number;
      optionalText: string | null;
    }
  ];
}
export interface Career {
  jobId: string;
  jobTitle: string;
  jobExperienceTime: string;
  jobExperienceTimeType: string;
  jobResponsibilities: string;
  jobDescription: string;
  skills: string[];
  requiredSkills: string;
  education: string;
}

export interface PortfolioState {
  careers: Career[];
  loading: boolean;
  error: null | any;
  careerForm: CareerForm | null;
}

const initialState: PortfolioState = {
  careers: [],
  loading: false,
  error: null,
  careerForm: null,
};

export default function careersReducer(
  state = initialState,
  action: any
): PortfolioState {
  switch (action.type) {
    case careerConstants.GET_ALL_CAREERS_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        careers: [...state.careers],
      };
    case careerConstants.GET_ALL_CAREERS_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        careers: [...action.payload],
      };
    case careerConstants.GET_ALL_CAREERS_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        careers: [...state.careers],
      };

    case careerConstants.DELETE_CV_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        careers: [...state.careers],
      };
    case careerConstants.DELETE_CV_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        careers: [...state.careers],
      };
    case careerConstants.DELETE_CV_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        careers: [...state.careers],
      };

    case careerConstants.GET_CAREER_FORM_REQUEST:
      return {
        ...state,
        loading: true,
        error: null,
        careers: [...state.careers],
      };
    case careerConstants.GET_CAREER_FORM_SUCCESS:
      return {
        ...state,
        loading: false,
        error: null,
        careers: [...state.careers],
        careerForm: { ...action.payload },
      };
    case careerConstants.GET_CAREER_FORM_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        careers: [...state.careers],
      };

    default:
      return state;
  }
}
