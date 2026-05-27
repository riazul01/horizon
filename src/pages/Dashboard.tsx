import Grid from "@mui/material/Grid";
import Kpis from "components/sections/dashboard/kpis";
import TotalSpent from "components/sections/dashboard/total-spent";
import Revenue from "components/sections/dashboard/revenue";
import CardSecurity from "components/sections/dashboard/CardSecurity";
import Tasks from "components/sections/dashboard/tasks";
import DailyTraffic from "components/sections/dashboard/daily-traffic";
import YourPiChart from "components/sections/dashboard/your-pi-chart";
import Trending from "components/sections/dashboard/trending";
import History from "components/sections/dashboard/history";
import Calendar from "components/sections/dashboard/Calendar";
import BusinessDesign from "components/sections/dashboard/BusinessDesign";
import TeamMembers from "components/sections/dashboard/team-members";
import ComplexTable from "components/sections/dashboard/complex-table";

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
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <DailyTraffic />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <YourPiChart />
      </Grid>
      <Grid size={{ xs: 12, lg: 8, xl: 6 }}>
        <Trending />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <History />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <Calendar />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <BusinessDesign />
      </Grid>
      <Grid size={{ xs: 12, md: 6, lg: 4, xl: 3 }}>
        <TeamMembers />
      </Grid>
      <Grid size={{ xs: 12, lg: 8, xl: 6 }}>
        <ComplexTable />
      </Grid>
    </Grid>
  );
};

export default Dashboard;
