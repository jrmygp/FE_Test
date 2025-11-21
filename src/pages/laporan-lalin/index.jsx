import { useState } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box, Stack, Tab, Tabs, TextField, TablePagination } from "@mui/material";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";
import { GetLalinData } from "../../endpoints";
import { useFetch } from "../../hooks/useFetch";

const LaporanLalinPage = () => {
  const [value, setValue] = useState("tunai");
  const [date, setDate] = useState("2023-11-1");
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const paymentGroups = {
    tunai: ["Tunai"],

    "e-toll": ["eBca", "eBni", "eBri", "eDKI", "eMandiri", "eMega", "eNobu"],

    "e-flo": ["eFlo"],

    ktp: ["DinasKary", "DinasMitra", "DinasOpr"],

    total: "ALL",

    "not-ktp": ["DinasKary", "DinasMitra", "DinasOpr"], // later used as exclude
  };

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const filterRawData = (data = [], selectedTab) => {
    const group = paymentGroups[selectedTab];

    // TOTAL → no filtering
    if (group === "ALL") return data;

    // NOT-KTP → exclude KTP group
    if (selectedTab === "not-ktp") {
      return data.filter((item) => {
        // If ANY KTP-type has value > 0 → EXCLUDE
        const isKTP = paymentGroups.ktp.some((k) => item[k] > 0);
        return !isKTP;
      });
    }

    // General case → include data if ANY of the payment keys > 0
    return data.filter((item) => group.some((k) => item[k] > 0));
  };

  const aggregateByPayments = (data, paymentKeys) => {
    const result = {};

    data?.forEach((item) => {
      const key = `${item.IdCabang}-${item.IdGerbang}-${item.IdGardu}-${item.Tanggal}`;

      if (!result[key]) {
        result[key] = {
          IdCabang: item.IdCabang,
          IdGerbang: item.IdGerbang,
          IdGardu: item.IdGardu,
          Tanggal: item.Tanggal,
          Golongan1: 0,
          Golongan2: 0,
          Golongan3: 0,
          Golongan4: 0,
          Golongan5: 0,
          totalLalin: 0,
        };
      }

      // Add to Golongan
      const golKey = `Golongan${item.Golongan}`;
      if (result[key][golKey] !== undefined) {
        result[key][golKey] += 1;
      }

      // Sum all related payments
      paymentKeys?.forEach((payKey) => {
        result[key].totalLalin += Number(item[payKey]) || 0;
      });
    });

    return Object.values(result);
  };

  const getAggregatedResult = (rawData, selectedTab) => {
    // 1. Filter raw data
    const filtered = filterRawData(rawData, selectedTab);

    // 2. Determine which payment keys to use
    let paymentKeys = [];

    if (selectedTab === "total") {
      // Sum ALL possible payment fields dynamically
      paymentKeys = [
        "Tunai",
        "eBca",
        "eBni",
        "eBri",
        "eDKI",
        "eMandiri",
        "eMega",
        "eNobu",
        "eFlo",
        "DinasKary",
        "DinasMitra",
        "DinasOpr",
      ];
    } else if (selectedTab === "not-ktp") {
      paymentKeys = ["Tunai", "eBca", "eBni", "eBri", "eDKI", "eMandiri", "eMega", "eNobu", "eFlo"]; // exclude KTP
    } else {
      paymentKeys = paymentGroups[selectedTab] || [];
    }

    // 3. Aggregate by selected payment(s)
    return aggregateByPayments(filtered, paymentKeys);
  };

  const { data } = useFetch(GetLalinData, "lalin-data", [date], { tanggal: date, limit: 999 });

  const rows = getAggregatedResult(data?.data?.rows?.rows, value) || []; // value = selected tab

  const paginatedRows = rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  // Group by IdCabang (Ruas)
  const ruasGroups = rows.reduce((acc, row) => {
    if (!acc[row.IdCabang]) {
      acc[row.IdCabang] = {
        Gol1: 0,
        Gol2: 0,
        Gol3: 0,
        Gol4: 0,
        Gol5: 0,
        totalLalin: 0,
      };
    }

    acc[row.IdCabang].Gol1 += row.Golongan1;
    acc[row.IdCabang].Gol2 += row.Golongan2;
    acc[row.IdCabang].Gol3 += row.Golongan3;
    acc[row.IdCabang].Gol4 += row.Golongan4;
    acc[row.IdCabang].Gol5 += row.Golongan5;
    acc[row.IdCabang].totalLalin += row.totalLalin;

    return acc;
  }, {});

  // Convert to array for easy mapping
  const ruasTotals = Object.entries(ruasGroups).map(([ruas, values]) => ({
    ruas,
    ...values,
  }));

  // Total keseluruhan
  const totalKeseluruhan = rows.reduce((sum, r) => sum + r.totalLalin, 0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
    setPage(0);
  };
  return (
    <Stack bgcolor={"white"} p={2} gap={2}>
      <Stack direction={"row"} gap={2} alignItems={"center"}>
        <TextField size="small" placeholder="Search" sx={{ mt: 1 }} />

        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <DemoContainer components={["DatePicker"]}>
            <DatePicker
              value={dayjs(date)}
              onChange={(value) => setDate(value.format("YYYY-MM-DD"))}
              slotProps={{
                textField: {
                  size: "small",
                },
              }}
            />
          </DemoContainer>
        </LocalizationProvider>
      </Stack>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs value={value} onChange={handleChange}>
          <Tab label="Total Tunai" value={"tunai"} />
          <Tab label="Total E-Toll" value={"e-toll"} />
          <Tab label="Total Flo" value={"e-flo"} />
          <Tab label="Total KTP" value={"ktp"} />
          <Tab label="Total Keseluruhan" value={"total"} />
          <Tab label="Total E-Toll + Tunai + Flo" value={"not-ktp"} />
        </Tabs>
      </Box>

      <TableContainer component={Paper}>
        <Table sx={{ minWidth: 700 }} aria-label="spanning table">
          <TableHead>
            <TableRow>
              <TableCell>No.</TableCell>
              <TableCell align="right">Ruas</TableCell>
              <TableCell align="right">Gerbang</TableCell>
              <TableCell align="right">Gardu</TableCell>
              <TableCell align="right">Hari</TableCell>
              <TableCell align="right">Tanggal</TableCell>

              {/* Gol I - Gol V (5 columns) */}
              <TableCell align="right">Gol I</TableCell>
              <TableCell align="right">Gol II</TableCell>
              <TableCell align="right">Gol III</TableCell>
              <TableCell align="right">Gol IV</TableCell>
              <TableCell align="right">Gol V</TableCell>

              <TableCell align="right">Total Lalin</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {paginatedRows.map((val, index) => (
              <TableRow key={index}>
                <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                <TableCell align="right">{val.IdCabang}</TableCell>
                <TableCell align="right">{val.IdGerbang}</TableCell>
                <TableCell align="right">{val.IdGardu}</TableCell>
                <TableCell align="right">{dayjs(val.Tanggal).format("DDDD")}</TableCell>
                <TableCell align="right">{dayjs(val.Tanggal).format("DD-MM-YYYY")}</TableCell>

                <TableCell align="right">{val.Golongan1}</TableCell>
                <TableCell align="right">{val.Golongan2}</TableCell>
                <TableCell align="right">{val.Golongan3}</TableCell>
                <TableCell align="right">{val.Golongan4}</TableCell>
                <TableCell align="right">{val.Golongan5}</TableCell>

                <TableCell align="right">{val.totalLalin}</TableCell>
              </TableRow>
            ))}

            {/* TOTAL PER RUAS */}
            {ruasTotals.map((rt, idx) => (
              <TableRow key={idx}>
                <TableCell />
                <TableCell colSpan={5}>Total Lalin Ruas {rt.ruas}</TableCell>

                <TableCell align="right">{rt.Gol1}</TableCell>
                <TableCell align="right">{rt.Gol2}</TableCell>
                <TableCell align="right">{rt.Gol3}</TableCell>
                <TableCell align="right">{rt.Gol4}</TableCell>
                <TableCell align="right">{rt.Gol5}</TableCell>

                <TableCell align="right">{rt.totalLalin}</TableCell>
              </TableRow>
            ))}

            {/* TOTAL KESELURUHAN */}
            <TableRow>
              <TableCell />
              <TableCell colSpan={10}>Total Lalin Keseluruhan</TableCell>
              <TableCell align="right">{totalKeseluruhan}</TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </TableContainer>

      <Box display={"flex"} justifyContent={"end"}>
        <TablePagination
          component="div"
          count={rows.length}
          page={page}
          onPageChange={handleChangePage}
          rowsPerPage={rowsPerPage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </Box>
    </Stack>
  );
};

export default LaporanLalinPage;
