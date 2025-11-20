/* eslint-disable no-unused-vars */
const Button = (theme) => {
  return {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
      styleOverrides: {
        root: {
          borderRadius: "4px",
          fontSize: "12px",
          fontWeight: 500,
        },
        outlined: {
          borderWidth: "2px",
          borderColor: "#22272B",
          fontWeight: 500,
        },
        containedPrimary: {
          "&.Mui-disabled": {
            backgroundColor: "#929FA9",
            color: "#fff", // optional — adjust text color if needed
          },
        },
        containedSecondary: {
          "&.Mui-disabled": {
            backgroundColor: "#929FA9",
            color: "#fff", // optional — adjust text color if needed
          },
        },
      },
    },
  };
};

export default Button;
