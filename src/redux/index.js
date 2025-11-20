import localforage from "localforage";
import { createStore } from "redux";
import { persistReducer, persistStore } from "redux-persist";

const actionTypes = {
  SET_TOKEN: "SET_TOKEN",
  RESET_TOKEN: "RESET_TOKEN",
};

const globalState = {
  token: "",
};

const rootReducer = (state = globalState, action) => {
  if (actionTypes.SET_TOKEN) {
    return {
      token: action.payload,
    };
  } else {
    return state;
  }
};

const persistConfig = {
  key: "app",
  storage: localforage,
};

const persistedReducer = persistReducer(persistConfig, rootReducer);

export const store = createStore(persistedReducer);
export const persistor = persistStore(store);

export const mapStateToProps = (state) => {
  return state;
};

export const mapDispatchToProps = (dispatch) => ({
  handleSetToken: (token) => {
    dispatch({
      type: actionTypes.SET_TOKEN,
      payload: token,
    });
  },
});
