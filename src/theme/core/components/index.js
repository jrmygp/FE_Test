import Button from "./Button";
import Input from "./Input";
import { merge } from "lodash";

const ComponentsOverrides = (theme) => {
  return merge(Button(theme), Input(theme));
};

export default ComponentsOverrides;
