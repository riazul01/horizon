import type { Theme, Components } from "@mui/material/styles";
import { inputAdornmentClasses } from "@mui/material/InputAdornment";
import { boxClasses } from "@mui/material/Box";

const InputAdornment: Components<
  Omit<Theme, "components">
>["MuiInputAdornment"] = {
  styleOverrides: {
    root: ({ theme }) => ({
      margin: "0 !important",
      color: theme.palette.text.primary,
      fontSize: theme.typography.h5.fontSize,

      [`&.${inputAdornmentClasses.sizeSmall}`]: {
        [`& .${boxClasses.root}`]: {
          fontSize: theme.typography.h6.fontSize,
        },
      },
    }),
    positionStart: ({ theme }) => ({
      paddingRight: theme.spacing(1),
    }),
  },
};

export default InputAdornment;
