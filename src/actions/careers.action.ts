import { AppThunk } from "store";
import { careerConstants } from "./constants";
import axios from "axios";
import { API } from "../../urlConfig";

const baseURL = API;

export const getCareers = (): AppThunk => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.GET_ALL_CAREERS_REQUEST });
      const res = await axios.get(`${baseURL}careers`);
      dispatch({
        type: careerConstants.GET_ALL_CAREERS_SUCCESS,
        payload: res?.data,
      });
    } catch (err) {
      console.log(err);
      dispatch({
        type: careerConstants.GET_ALL_CAREERS_FAILURE,
        payload: err,
      });
    }
  };
};

export const deleteCvById = (data: string): AppThunk => {
  return async (dispatch) => {
    try {
      dispatch({ type: careerConstants.DELETE_CV_REQUEST });
      const res = await axios.delete(`${baseURL}careers/response/cv/${data}`);
      dispatch({
        type: careerConstants.DELETE_CV_SUCCESS,
      });
    } catch (err) {
      console.log(err);
      dispatch({
        type: careerConstants.DELETE_CV_FAILURE,
        payload: err,
      });
    }
  };
};

export const getCareerForm = (): AppThunk => {
  return async (dispatch) => {
    try {
      dispatch({
        type: careerConstants.GET_CAREER_FORM_REQUEST,
      });
      const { data } = await axios.get(`${baseURL}form-builder/career`);
      dispatch({
        type: careerConstants.GET_CAREER_FORM_SUCCESS,
        payload: data,
      });
    } catch (error) {
      console.log(error);
      dispatch({
        type: careerConstants.GET_CAREER_FORM_FAILURE,
      });
    }
  };
};
