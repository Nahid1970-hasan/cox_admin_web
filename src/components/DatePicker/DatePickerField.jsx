import { forwardRef } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { DateTime } from "luxon";
import styled from "styled-components";
import { Input } from "../style/Input_styled";

function normalizeYmd(v) {
  if (v == null || v === "") return "";
  const s = String(v);
  return s.length >= 10 ? s.slice(0, 10) : s;
}

function ymdToDate(v) {
  const s = normalizeYmd(v);
  if (!s) return null;
  const dt = DateTime.fromISO(s, { zone: "utc" });
  return dt.isValid ? dt.toJSDate() : null;
}

function jsDateToYmd(d) {
  if (!(d instanceof Date) || Number.isNaN(d.valueOf())) return "";
  return DateTime.fromJSDate(d).toISODate() || "";
}

const DatePickerTheme = styled.div`
  /* Make the custom input behave like our Input */
  .react-datepicker-wrapper {
    width: 100%;
    display: block;
  }

  .react-datepicker__input-container {
    width: 100%;
    display: block;
  }

  .react-datepicker__input-container input {
    width: 100%;
  }

  .react-datepicker {
    background: rgba(254, 254, 255, 0.96);
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 12px;
    color: rgba(11, 11, 11, 0.92);
    box-shadow: 0 10px 30px rgba(149, 134, 134, 0.35);
  }

  .react-datepicker__header {
    background: transparent;
    border-bottom: 1px solid rgba(255, 255, 255, 0.12);
  }

  .react-datepicker__current-month,
  .react-datepicker__day-name,
  .react-datepicker__day,
  .react-datepicker__time-name {
    color: rgba(13, 12, 12, 0.92);
  }

  .react-datepicker__navigation-icon::before {
    border-color: rgba(6, 6, 6, 0.75);
  }

  .react-datepicker__day:hover {
    background: rgba(255, 255, 255, 0.12);
    border-radius: 8px;
  }

  .react-datepicker__day--today {
    background: rgba(59, 130, 246, 0.25);
    border-radius: 8px;
  }

  .react-datepicker__day--selected,
  .react-datepicker__day--keyboard-selected {
    background: rgba(59, 130, 246, 0.55);
    border-radius: 8px;
    color: #fff;
  }

  .react-datepicker__triangle {
    display: none;
  }

  .react-datepicker__year-dropdown,
  .react-datepicker__month-dropdown,
  .react-datepicker__month-year-dropdown {
    background: rgba(254, 254, 255, 0.98);
    border: 1px solid rgba(0, 0, 0, 0.12);
    border-radius: 8px;
  }

  .react-datepicker__year-option,
  .react-datepicker__month-option,
  .react-datepicker__month-year-option {
    color: rgba(13, 12, 12, 0.92);
  }

  .react-datepicker__year-option:hover,
  .react-datepicker__month-option:hover,
  .react-datepicker__month-year-option:hover {
    background: rgba(59, 130, 246, 0.15);
  }

  .react-datepicker__year-read-view--down-arrow,
  .react-datepicker__month-read-view--down-arrow {
    border-top-color: rgba(6, 6, 6, 0.65);
  }
`;

const DateInput = forwardRef(function DateInput(props, ref) {
  const { value, onClick, onBlur, name, id, placeholder } = props;
  return (
    <Input
      ref={ref}
      type="text"
      name={name}
      id={id}
      value={value || ""}
      placeholder={placeholder}
      readOnly
      onClick={onClick}
      onBlur={onBlur}
    />
  );
});

/**
 * Reusable date picker that reads/writes `YYYY-MM-DD` strings.
 */
export function DatePickerField({
  value,
  onChange,
  name = "date",
  id = "date",
  placeholder = "YYYY-MM-DD",
  onBlur,
  placement = "bottom-start",
  clearable = true,
  showMonthDropdown = true,
  showYearDropdown = true,
  scrollableYearDropdown = true,
  yearDropdownItemNumber = 100,
  dropdownMode = "select",
}) {
  return (
    <DatePickerTheme>
      <DatePicker
        selected={ymdToDate(value)}
        onChange={(d) => (typeof onChange === "function" ? onChange(jsDateToYmd(d)) : undefined)}
        dateFormat="yyyy-MM-dd"
        isClearable={clearable}
        placeholderText={placeholder}
        popperPlacement={placement}
        wrapperClassName="w-100"
        showMonthDropdown={showMonthDropdown}
        showYearDropdown={showYearDropdown}
        scrollableYearDropdown={scrollableYearDropdown}
        yearDropdownItemNumber={yearDropdownItemNumber}
        dropdownMode={dropdownMode}
        customInput={<DateInput name={name} id={id} onBlur={onBlur} placeholder={placeholder} />}
      />
    </DatePickerTheme>
  );
}

