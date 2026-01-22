import { combineReducers, createStore } from "redux";

import { dataReducer } from "./reducers/dataReducer";



const rooReducer = combineReducers({
    data: dataReducer,
});

export const store = createStore(rooReducer);
export type RootState = ReturnType<typeof rooReducer>;
