import Grid from "@mui/material/Grid";
import Kpis from "components/sections/dashboard/kpis";
import TotalSpent from "components/sections/dashboard/total-spent";
import Revenue from "components/sections/dashboard/revenue";
import CardSecurity from "components/sections/dashboard/CardSecurity";
import Tasks from "components/sections/dashboard/tasks";

const Dashboard = () => {
  return (
    <Grid container spacing={2.5}>
      <Grid size={{ xs: 12 }}>
        <Kpis />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <TotalSpent />
      </Grid>
      <Grid size={{ xs: 12, md: 6 }}>
        <Revenue />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <CardSecurity />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <Tasks />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
