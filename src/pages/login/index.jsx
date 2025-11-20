import { Button, FormControl, FormHelperText, FormLabel, Grid, Stack, TextField } from "@mui/material";
import { useFormik } from "formik";
import * as yup from "yup";
import logo from "@/assets/jasamarga.png";
import highway from "@/assets/highway.jpg";
import { Login } from "../../endpoints";
import { useSnackbar } from "notistack";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

const LoginPage = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const { enqueueSnackbar } = useSnackbar();

  const formik = useFormik({
    initialValues: {
      username: "",
      password: "",
    },
    validationSchema: yup.object().shape({
      username: yup.string().required("This field is required"),
      password: yup.string().required("This field is required"),
    }),
    onSubmit: async (values) => {
      try {
        const response = await Login(values);
        localStorage.setItem("token", response.token);
        enqueueSnackbar("Welcome back", {
          variant: "success",
        });
      } catch (error) {
        enqueueSnackbar(error.response.data.message, {
          variant: "error",
        });
      }
    },
  });

  useEffect(() => {
    if (token) {
      navigate("/dashboard");
    }
  }, [token]);
  return (
    <Grid container height="100vh">
      <Grid size={{ xs: 12, md: 6 }} sx={{ overflow: "auto" }}>
        <Stack gap={2} px={10} height="100%" alignItems="center" justifyContent="center">
          <img src={logo} className="h-56 w-56" />

          <FormControl error={formik.errors.username} fullWidth>
            <FormLabel>Username</FormLabel>
            <TextField
              size="small"
              fullWidth
              placeholder="Input username"
              name="username"
              onChange={formik.handleChange}
            />
            <FormHelperText>{formik.errors.username}</FormHelperText>
          </FormControl>

          <FormControl error={formik.errors.password} fullWidth>
            <FormLabel>Password</FormLabel>
            <TextField
              size="small"
              fullWidth
              placeholder="Input password"
              name="password"
              onChange={formik.handleChange}
              type="password"
            />
            <FormHelperText>{formik.errors.password}</FormHelperText>
          </FormControl>

          <Button size="large" fullWidth variant="contained" onClick={formik.handleSubmit}>
            Login
          </Button>
        </Stack>
      </Grid>

      <Grid
        size={{ xs: 0, md: 6 }}
        sx={{
          height: "100%",
        }}
      >
        <img src={highway} className="w-full h-full object-cover" />
      </Grid>
    </Grid>
  );
};

export default LoginPage;
