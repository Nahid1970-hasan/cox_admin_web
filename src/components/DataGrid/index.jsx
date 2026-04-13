import { StyledDatagrid } from "../style/Datagrid_styled";
import {
  createContext,
  useCallback,
  useEffect,
  useReducer,
  useState,
} from "react";
import { RowBuilder } from "./RowBuilder";
import { HeaderBuilder } from "./HeaderBuilder";
import { Center } from "../style/Center_styled";

export const GridContext = createContext(null);

const EMPTY_COLUMNS = [];

function ascReducer(state, action) {
  if (action.type === "reset") {
    return Array.from({ length: action.size }, () => null);
  }
  if (action.type === "toggle") {
    return state.map((v, i) => (i === action.index ? !v : v));
  }
  return state;
}

function buildColumnModel(selectable, colDefs) {
  const safe = Array.isArray(colDefs) ? colDefs : [];
  if (selectable) {
    return [
      { field: "checkbox", type: "checkbox", sortable: false },
      ...safe,
    ];
  }
  return [...safe];
}

/**
 * Data grid (styled via Datagrid_styled).
 * @param {object[]} [columns] — column definitions (preferred)
 * @param {object[]} [colums] — alias for columns (legacy)
 * @param {object[]} rows — row data; keep reference stable when unchanged (e.g. useMemo)
 * @param {boolean} [selectable]
 */
export default function DataGrid({
  columns,
  colums,
  rows = [],
  selectable = false,
  getSelectedIds,
  getAllRows,
  emptyMessage,
}) {
  const resolvedCols = Array.isArray(columns)
    ? columns
    : Array.isArray(colums)
      ? colums
      : EMPTY_COLUMNS;

  const initialModel = buildColumnModel(selectable, resolvedCols);

  const [dataColums, setDataColums] = useState(initialModel);
  const [dataRows, setDataRows] = useState(() =>
    selectable ? rows.map((d) => ({ ...d, checkbox: false })) : [...rows]
  );
  const [asc, ascDispatch] = useReducer(
    ascReducer,
    initialModel.length,
    (n) => Array.from({ length: n }, () => null)
  );
  const [mainSelect, setMainSelect] = useState(0);
  const [selectIds, setSelectIds] = useState([]);

  useEffect(() => {
    const next = buildColumnModel(selectable, resolvedCols);
    setDataColums(next);
    ascDispatch({ type: "reset", size: next.length });
  }, [selectable, resolvedCols]);

  useEffect(() => {
    if (selectable) {
      setDataRows(rows.map((d) => ({ ...d, checkbox: false })));
    } else {
      setDataRows([...rows]);
    }
  }, [rows, selectable]);

  const sortGrid = useCallback(
    (i) => {
      const colum = dataColums[i];
      if (
        !colum ||
        colum.sortable === false ||
        colum.type === "checkbox" ||
        colum.type === "action" ||
        colum.type === "custom" ||
        colum.type === "image"
      ) {
        return;
      }

      const field = colum.field;
      const type = colum.type;
      let sortedRow;

      if (type === "number") {
        sortedRow = [...dataRows].sort(
          (a, b) => (Number(a[field]) || 0) - (Number(b[field]) || 0)
        );
      } else if (type === "state") {
        sortedRow = [...dataRows].sort((a, b) =>
          String(a[field]?.label ?? "")
            .toLowerCase()
            .localeCompare(String(b[field]?.label ?? "").toLowerCase())
        );
      } else {
        sortedRow = [...dataRows].sort((a, b) =>
          String(a[field] ?? "")
            .toLowerCase()
            .localeCompare(String(b[field] ?? "").toLowerCase())
        );
      }

      const ascending = asc[i] !== true;
      setDataRows(ascending ? sortedRow : [...sortedRow].reverse());
      ascDispatch({ type: "toggle", index: i });
    },
    [asc, dataRows, dataColums]
  );

  useEffect(() => {
    if (typeof getSelectedIds === "function") {
      getSelectedIds(selectIds);
    }
    if (!selectable) return;
    if (selectIds.length === dataRows.length && dataRows.length > 0) {
      setMainSelect(1);
    } else if (selectIds.length === 0) {
      setMainSelect(0);
    } else {
      setMainSelect(2);
    }
  }, [selectIds, getSelectedIds, selectable, dataRows.length]);

  useEffect(() => {
    if (typeof getAllRows === "function") {
      getAllRows(dataRows);
    }
  }, [dataRows, getAllRows]);

  useEffect(() => {
    if (!selectable) return;
    const idCol = resolvedCols.find((d) => d.key);
    if (!idCol) return;
    setSelectIds(
      dataRows.filter((d) => d.checkbox).map((d) => d[idCol.field])
    );
  }, [dataRows, selectable, resolvedCols]);

  const hasRows = dataRows.length > 0;

  return (
    <GridContext.Provider
      value={{
        mainSelect,
        setMainSelect,
        selectable,
        colums: dataColums,
        setColumns: setDataColums,
        rows: dataRows,
        setRows: setDataRows,
        sortGrid,
        asc,
      }}
    >
      <StyledDatagrid>
        <div>
          <div>
            <HeaderBuilder />
          </div>
        </div>
        {hasRows ? (
          <div>
            <RowBuilder />
          </div>
        ) : (
          <div
            style={{
              position: "relative",
              height: "200px",
            }}
          >
            <Center
              style={{
                position: "absolute",
                width: "100%",
                display: "inline-flex",
                height: "80%",
              }}
            >
              {emptyMessage ?? "There is no row to show"}
            </Center>
          </div>
        )}
      </StyledDatagrid>
    </GridContext.Provider>
  );
}
