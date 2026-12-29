import { AppThunk } from "store";
import { formConstants } from "./constants";
import { API } from "../../urlConfig";
import axios, { AxiosError } from "axios";

const baseURL = API;

const commonErrorMessage = {
  message: "Something went wrong",
};

export const getFormById = (data): AppThunk => {
  return async (dispatch) => {
    try {
      dispatch({ type: formConstants.GET_FORM_REQUET });
      const res = await axios.get(`${baseURL}form-builder/${data}`);
      dispatch({
        type: formConstants.GET_FORM_SUCCESS,
        payload: res?.data,
      });
    } catch (err) {
      console.log(err);
      if (err instanceof AxiosError) {
        dispatch({
          type: formConstants.GET_FORM_FAILURE,
          payload: err?.response?.data,
        });
      } else {
        dispatch({
          type: formConstants.GET_FORM_FAILURE,
          payload: commonErrorMessage,
        });
      }
    }
  };
};

export const submitForm = (data: any): AppThunk => {
  return async (dispatch) => {
    try {
      dispatch({ type: formConstants.SUBMIT_FORM_REQUET });
      const res = await axios.post(`${baseURL}form-builder/response`, data);
      dispatch({
        type: formConstants.SUBMIT_FORM_SUCCESS,
        payload: res?.data,
      });
    } catch (err) {
      console.log(err);
      if (err instanceof AxiosError) {
        dispatch({
          type: formConstants.SUBMIT_FORM_FAILURE,
          payload: err?.response?.data,
        });
      } else {
        dispatch({
          type: formConstants.SUBMIT_FORM_FAILURE,
          payload: commonErrorMessage,
        });
      }
    }
  };
};
