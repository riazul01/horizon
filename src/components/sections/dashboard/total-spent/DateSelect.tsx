import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import dayjs from "dayjs";

const DateSelect = () => {
  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <DatePicker
        views={["month", "year"]}
        defaultValue={dayjs("Jan-2024")}
        format="MMM YYYY"
        sx={(theme) => ({
          boxShadow: 0,
          flexShrink: 0,
          "& .MuiPickersInputBase-root": {
            px: 1,
            color: "neutral.darker",
            background: `${theme.palette.neutral.light} !important`,

            "& .MuiPickersInputBase-sectionsContainer": {
              py: 0.75,
              width: "auto",
              minWidth: 80,
            },
          },
          "& .MuiPickersOutlinedInput-root": {
            "& .MuiPickersOutlinedInput-notchedOutline": {
              borderWidth: 0,
            },
            "&:hover .MuiPickersOutlinedInput-notchedOutline": {
              borderWidth: 0,
            },
            "&.Mui-focused .MuiPickersOutlinedInput-notchedOutline": {
              borderWidth: 0,
            },
          },
          "& .MuiPickersSectionList-sectionContent": {
            color: "neutral.darker",
            fontSize: "body2.fontSize",
          },
          "& .MuiIconButton-edgeEnd": {
            color: "neutral.darker",
            background: "transparent !important",
            margin: 0,

            "& > svg": {
              fontSize: "subtitle1.fontSize",
            },
          },
        })}
      />
    </LocalizationProvider>
  );
};

export default DateSelect;
