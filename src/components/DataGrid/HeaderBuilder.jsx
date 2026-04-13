import { GridContext } from ".";

import { CellItem } from "../style/Datagrid_styled";
import { useContext } from "react";
import { IconButton } from "../IconButton";
import { Tooltip } from "../Tooltip";
import { Checkbox } from "../Checkbox";
import { useEffect } from "react";
import { memo } from "react"; 

export const HeaderBuilder = memo(() => { 
  const { mainSelect, setMainSelect, setRows, colums, sortGrid, asc, selectable } = useContext(GridContext);

  useEffect(() => {
    if (!selectable) return;
    if (mainSelect == 1) {
      setRows((rows) => rows.map((d) => ({ ...d, checkbox: true })));
    } else if (mainSelect == 0) {
      setRows((rows) => rows.map((d) => ({ ...d, checkbox: false })));
    }
  }, [mainSelect, selectable, setRows]);

  return colums.map((header, i) => (
    header.hide && !header.key?
    "":
    <CellItem
      $isHeader
      style={{ width: header.type == "checkbox" ? "20px" : header.type == "action" ? header.icons.length<2?"60px":header.icons.length? (40*header.icons.length)+"px":"auto": header.width ? header.width : "auto"}}
      key={header.field ?? `col-${i}`}
      alignment={header.type == "action" ? "center" : header.alignment}
      type={header.type}
      hide={header.hide}
      fontSize={"girdHeaderFontSize"}
      onClick={(e) => (header.type != "custom" && header.type != "action" && header.sortable != false) && sortGrid(i)}
    >
      {header.type == "checkbox" ? (
        <Checkbox size="sm" selectColor="primaryFont" hoverColor={"gridRowOdd"} checked={mainSelect} onClick={(e) => { setMainSelect(+e.target.checked); }} />
      ) : (
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: header.type == "action" ? "center" : "space-between",
            gap: "0.15rem",
            width: "100%",
            minWidth: 0,
          }}
        >
          <span style={{ minWidth: 0, overflow: "hidden", textOverflow: "ellipsis" }}>
            {header.description ? (
              <Tooltip position={"bottom"} background={"girdHeader"} color={"girdHeaderFont"} headerTitle={"girdHeaderFontSize"} title={header.description}>
                {header.headerName}
              </Tooltip>
            ) : (
              header.headerName
            )}
          </span>
          {header.type != "custom" && header.type != "action" && header.sortable != false ? (
            <div style={{ display: "flex", flexShrink: 0 }}>
              <div className={asc[i] == null ? "" : "show"}>
                <IconButton key={i} onClick={(e) => {}}>
                  {asc[i] == true || asc[i] == null ? (
                    <span className="material-icons md-15">arrow_upward</span>
                  ) : (
                    <span className="material-icons md-15">arrow_downward</span>
                  )}
                </IconButton>
              </div>
            </div>
          ) : null}
        </div>
      )}
    </CellItem>)
  );
});
