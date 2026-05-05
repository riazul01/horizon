import Grid from "@mui/material/Grid";
import Kpis from "components/sections/dashboard/kpis";
import TotalSpent from "components/sections/dashboard/total-spent";

const Dashboard = () => {
  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12 }}>
        <Kpis />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TotalSpent />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
