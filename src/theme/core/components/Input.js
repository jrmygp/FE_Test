/* eslint-disable no-unused-vars */
const Input = (theme) => {
  return {
    MuiOutlinedInput: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          textTransform: "none",
          borderRadius: "4px",
          fontSize: "16px",
          border: "none",
          backgroundColor: "#ffff",
        },
      },
    },
  };
};

export default Input;
