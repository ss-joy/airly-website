// reducers/index.ts
import { combineReducers } from "redux";
import portfolioReducers from "./portfolio.reducers";
import careersReducer from "./careers.reducer";
import formsReducer from "./forms.reducer";

const rootReducer = combineReducers({
  portfolio: portfolioReducers,
  careers: careersReducer,
  forms: formsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
