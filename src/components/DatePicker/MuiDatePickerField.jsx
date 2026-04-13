import { DateTime } from "luxon";
import dayjs from "dayjs";
import styled from "styled-components";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import TextField from "@mui/material/TextField";

function normalizeYmd(v) {
  if (v == null || v === "") return "";
  const s = String(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

function ymdToDayjs(v) {
  const s = normalizeYmd(v);
  if (!s) return null;
  const dt = DateTime.fromISO(s, { zone: "utc" });
  if (!dt.isValid) return null;
  return dayjs(dt.toISODate());
}

function dayjsToYmd(d) {
  if (!d || typeof d.isValid !== "function" || !d.isValid()) return "";
  return DateTime.fromJSDate(d.toDate()).toISODate() || "";
}

const DarkPickerScope = styled.div`
  /* Make the input look like our Input_styled */
  .MuiTextField-root {
    width: 100%;
    margin-top: 0.55rem;
  }

  .MuiInputBase-root {
    height: 35px;
    padding: 0;
    border: 1px solid ${(p) => p.theme.colors.inputBorder};
    border-radius: 0;
    background-color: ${(p) => p.theme.colors.inputBackground};
    color: ${(p) => p.theme.colors.inputFont};
    font-size: ${(p) => p.theme.fontSize.font};
    font-family: var(--dashboard-font);
  }

  .MuiInputBase-input {
    padding: 0.375rem 0.75rem;
    height: 35px;
    box-sizing: border-box;
  }

  .MuiInputBase-root.Mui-focused {
    outline: none;
    border: 2px solid ${(p) => p.theme.colors.inputBorder};
  }

  .MuiOutlinedInput-notchedOutline {
    border: 0;
  }

  .MuiSvgIcon-root {
    color: rgba(255, 255, 255, 0.65);
  }

  /* dropdown/popup */
  .MuiPaper-root {
    background: rgba(20, 20, 24, 0.96);
    color: rgba(255, 255, 255, 0.92);
    border: 1px solid rgba(255, 255, 255, 0.12);
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.35);
  }

  .MuiPickersCalendarHeader-label,
  .MuiDayCalendar-weekDayLabel,
  .MuiPickersDay-root,
  .MuiTypography-root {
    color: rgba(255, 255, 255, 0.92);
  }

  .MuiPickersDay-root:hover {
    background: rgba(255, 255, 255, 0.12);
  }

  .MuiPickersDay-today:not(.Mui-selected) {
    border-color: rgba(59, 130, 246, 0.6);
  }
`;

/**
 * Reusable MUI date picker that reads/writes `YYYY-MM-DD` strings.
 * Uses your `Input_styled` so it matches other fields.
 */
export function MuiDatePickerField({
  value,
  onChange,
  name = "date",
  id = "date",
  placeholder = "YYYY-MM-DD",
  onBlur,
  clearable = true,
}) {
  return (
    <DarkPickerScope>
      <LocalizationProvider dateAdapter={AdapterDayjs}>
        <DatePicker
          value={ymdToDayjs(value)}
          onChange={(next) => (typeof onChange === "function" ? onChange(dayjsToYmd(next)) : undefined)}
          slotProps={{
            textField: {
              name,
              id,
              placeholder,
              onBlur,
              variant: "outlined",
              fullWidth: true,
            },
            field: { clearable },
          }}
          slots={{ textField: TextField }}
        />
      </LocalizationProvider>
    </DarkPickerScope>
  );
}

