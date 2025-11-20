import { Grid, Stack } from "@mui/material";
import PageTitle from "../../components/PageTitle";
import BarChart from "../../components/BarChart";
import DoughnutChart from "../../components/DoughnutChart";
import { useFetch } from "../../hooks/useFetch";
import { GetDashboardData } from "../../endpoints";

const DashboardPage = () => {
  const { data } = useFetch(GetDashboardData, [], {});
  console.log(data);

  const map = {
    BCA: "eBca",
    BRI: "eBri",
    BNI: "eBni",
    DKI: "eDKI",
    Mandiri: "eMandiri",
    Flo: "eFlo",
    Ktp: "KTP", // placeholder key
  };

  const rows = data?.data?.rows?.rows || [];

  const lalinByPembayaran = {
    labels: Object.keys(map),
    data: Object.entries(map).map(([label, key]) => {
      if (label === "Ktp") {
        // special case → sum these 3 fields
        return rows.reduce(
          (sum, item) => sum + (item.DinasKary || 0) + (item.DinasMitra || 0) + (item.DinasOpr || 0),
          0
        );
      }

      // normal categories → sum based on field
      return rows.reduce((sum, item) => sum + (item[key] || 0), 0);
    }),
  };

  const lalinByShift = (arr) => {
    const ignoreKeys = ["id", "IdCabang", "IdGerbang", "Tanggal", "Shift", "IdGardu", "Golongan", "IdAsalGerbang"];

    const shiftTotals = { 1: 0, 2: 0, 3: 0 };

    arr?.forEach((item) => {
      const shift = item.Shift;

      Object.keys(item)?.forEach((key) => {
        if (!ignoreKeys.includes(key) && typeof item[key] === "number") {
          shiftTotals[shift] += item[key];
        }
      });
    });

    return {
      labels: ["Shift 1", "Shift 2", "Shift 3"],
      data: [shiftTotals[1], shiftTotals[2], shiftTotals[3]],
    };
  };

  const lalinByGerbang = (arr) => {
    const ignoreKeys = ["id", "IdCabang", "IdGerbang", "Tanggal", "Shift", "IdGardu", "Golongan", "IdAsalGerbang"];

    const totals = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };

    arr?.forEach((item) => {
      const gerbang = item.IdGerbang;
      if (totals[gerbang] === undefined) return;

      Object.keys(item)?.forEach((key) => {
        if (!ignoreKeys?.includes(key) && typeof item[key] === "number") {
          totals[gerbang] += item[key];
        }
      });
    });

    return {
      labels: ["Gerbang 1", "Gerbang 2", "Gerbang 3", "Gerbang 4", "Gerbang 5"],
      data: [totals[1], totals[2], totals[3], totals[4], totals[5]],
    };
  };

  const lalinByCabang = (rows) => {
    if (!rows || rows.length === 0) return { labels: [], data: [] };

    const ignoreKeys = ["id", "IdCabang", "IdGerbang", "Tanggal", "Shift", "IdGardu", "Golongan", "IdAsalGerbang"];

    const cabangTotals = {};

    rows?.forEach((item) => {
      const cabang = item.IdCabang;
      if (!cabangTotals[cabang]) cabangTotals[cabang] = 0;

      Object.keys(item)?.forEach((key) => {
        if (!ignoreKeys?.includes(key) && typeof item[key] === "number") {
          cabangTotals[cabang] += item[key];
        }
      });
    });

    return {
      labels: Object.keys(cabangTotals).map((c) => `Cabang ${c}`),
      data: Object.values(cabangTotals),
    };
  };

  return (
    <Stack gap={2}>
      <PageTitle title={"Dashboard"} />

      <Grid container spacing={4}>
        <Grid size={7}>
          <BarChart title={"Jumlah Lalin / Pembayaran"} data={lalinByPembayaran} />
        </Grid>
        <Grid size={5}>
          <DoughnutChart data={lalinByShift(data?.data?.rows?.rows)} />
        </Grid>
        <Grid size={7}>
          <BarChart title={"Jumlah Lalin / Gerbang"} data={lalinByGerbang(data?.data?.rows?.rows)} />
        </Grid>
        <Grid size={5}>
          <DoughnutChart data={lalinByCabang(data?.data?.rows?.rows)} />
        </Grid>
      </Grid>
    </Stack>
  );
};

export default DashboardPage;
