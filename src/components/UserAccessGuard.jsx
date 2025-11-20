/* eslint-disable react-hooks/exhaustive-deps */
import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const UserAccessGuard = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    if (location.pathname !== "/" && !token) {
      navigate("/");
    }
  }, [location.pathname, token]);

  return children;
};

export default UserAccessGuard;
