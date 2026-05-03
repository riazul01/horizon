import Grid from "@mui/material/Grid";
import Kpis from "components/sections/dashboard/kpis";

const Dashboard = () => {
  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12 }}>
        <Kpis />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
