import { memo } from "react";
import { useContext, useRef } from "react";
import { GridContext } from ".";
import { Checkbox } from "../Checkbox";
import { Chip } from "../Chip";
import { IconButton } from "../IconButton";
import { CellItem } from "../style/Datagrid_styled";
import { Tooltip } from "../Tooltip";
import { Input } from "../style/Input_styled";
import { formatGridDate, formatGridDatetime, formatGridTimeStamp } from "../../utils/helper";

export const GridRow = memo(({ row, index }) => {

  const rowRef = useRef(null);

  const { rows, setRows, colums, selectable } = useContext(GridContext);

  //console.log(colums);

  function getRow(callback) {
    //console.log(rowRef.current.innerText);
    let id = rowRef.current.innerText;
    callback(id, rows);
  }

  function updateCheckedRow(e) {
    setRows(rows => rows.map(d => d == row ? { ...d, checkbox: e.target.checked } : d));
  }

  function updateInputRow(e) {
    setRows(rows => rows.map(d => d == row ? { ...d, item_value : e.target.value } : d));
  }
 
  return (
    colums.map((k, j) =>
    k.hide && !k.key?
    "":
    k.type == 'checkbox' ? (
        <CellItem key={k.field ?? j} width={'30px'} >
          <Checkbox size="sm" selectColor="inputFont" hoverColor={'girdHeader'} checked={row.checkbox} onClick={updateCheckedRow} />
        </CellItem>
      ): k.type == 'input' ? (
        <CellItem key={k.field ?? j} width={k.width }>
           <Input  type="text" marginTop={'0'} min={0} fontSize={"girdBodyFontSize"} minWidth={'60px'} maxWidth={'200px'} max={1000000} defaultValue={row[k.field]} maxLength={10}  name={k.field} onChange={updateInputRow} />
        </CellItem>
      ) :
        k.type == "custom" ? (
          <CellItem key={k.field ?? j} type={k.type} hide={k.hide} width={k.width } alignment={k.alignment}>
            <div>
              {
                typeof row[k.field] == 'function' ?
                  <IconButton color={k.color} onClick={row[k.field]}>
                    <span className="material-icons md-15">{k.icon}</span>
                  </IconButton> : <></>
              }
            </div>
          </CellItem>
        ) : k.type == "action" ? (
          <CellItem key={k.field ?? j} type={k.type} hide={k.hide} width={k.icons.length? (40*k.icons.length)+"px":"auto"} alignment={"center"}>
            <div>
              {k.icons.map((f, i) => {
                // console.log(k.descriptions);
                return !!k.descriptions ?
                  <Tooltip background={index%2!=0?'gridRowOdd':'gridBody'} position={'left'} color={"gridBodyFont"}  key={i} title={k.descriptions[i]}>
                    <IconButton
                      color={k.colors[i]}
                      onClick={() => getRow(k.callBacks[i])}
                    >
                      <span className="material-icons md-18">{f}</span>
                    </IconButton>


                  </Tooltip>
                  :
                  <IconButton
                    key={i}
                    color={k.colors[i]}
                    onClick={() => getRow(k.callBacks[i])}
                  >
                    <span className="material-icons md-18">{f}</span>
                  </IconButton>
              })}
            </div>
          </CellItem>
        ) : k.type == "state" ? (
          <CellItem key={k.field ?? j} type={k.type} hide={k.hide} width={k.width }>
            <div ref={k.key && rowRef}>
              <Chip label={row[k.field].label} color={row[k.field].color} />
            </div>
          </CellItem>) : k.type == "number" ? (<CellItem key={k.field ?? j} type={k.type} width={k.width } fontSize={"girdBodyFontSize"} hide={k.hide} >
            <div ref={k.key && rowRef}>
              {!!k.decimals ?
                row[k.field].toFixed(k.decimals)
                : row[k.field]}
            </div>
          </CellItem>):k.type == "password" ? (<CellItem key={k.field ?? j} type={k.type} width={k.width } hide={k.hide} >
            <div ref={k.key && rowRef}>
              ********
            </div>
          </CellItem>)  : k.type == "board" ? 
          (
            <CellItem key={k.field ?? j} type={k.type} hide={k.hide} width={k.width } fontSize={"girdBodyFontSize"} alignment={k.alignment} >
              <div ref={k.key && rowRef}>
                { row[k.field]==undefined?"---":row[k.field].length < 40 ? row[k.field]
                  : isNaN(row[k.field]) ? row[k.field].substr(0, 40) + "..." : row[k.field]
              }
              </div>
            </CellItem>
          ): k.type == "link" ? (
            <CellItem key={k.field ?? j} type={k.type} hide={k.hide} width={k.width} fontSize={"girdBodyFontSize"} alignment={k.alignment ?? "center"}>
              <div ref={k.key && rowRef}>
                {(() => {
                  const raw = row[k.field];
                  const s = raw == null ? "" : String(raw).trim();
                  if (!s) return "---";
                  const href = /^https?:\/\//i.test(s) ? s : `https://${s}`;
                  return (
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      style={{ cursor: "pointer", textDecoration: "underline", color: "#1565c0" }}
                    >
                      {k.linkText ?? "ProjectLink"}
                    </a>
                  );
                })()}
              </div>
            </CellItem>
          ): k.type == "textButton" ? (
            <CellItem key={k.field ?? j} type={k.type} hide={k.hide} width={k.width} fontSize={"girdBodyFontSize"} alignment={k.alignment}>
              <div ref={k.key && rowRef}>
                {(() => {
                  const raw = row[k.field];
                  const label = raw == null || String(raw).trim() === "" ? "---" : String(raw);
                  if (label === "---" || typeof k.onClick !== "function") {
                    return label;
                  }
                  return (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        k.onClick(row);
                      }}
                      style={{
                        margin: 0,
                        padding: 0,
                        border: "none",
                        background: "none",
                        font: "inherit",
                        cursor: "pointer",
                        textDecoration: "underline",
                        color: "#1565c0",
                      }}
                    >
                      {label}
                    </button>
                  );
                })()}
              </div>
            </CellItem>
          ): k.type == "date" ? 
          (
            <CellItem key={k.field ?? j} type={k.type} hide={k.hide}  width={k.width } fontSize={"girdBodyFontSize"} alignment={k.alignment}>
              <div ref={k.key && rowRef}>
                { row[k.field]==undefined?"---":row[k.field].length < 15 ? formatGridDate(row[k.field]): row[k.field]
              }
              </div>
            </CellItem>
          ): k.type == "datetime" ? 
          (
            <CellItem key={k.field ?? j} type={k.type} hide={k.hide}  width={k.width } fontSize={"girdBodyFontSize"} alignment={k.alignment}>
              <div ref={k.key && rowRef}>
                { row[k.field]==undefined?"---":row[k.field].length < 18 ? formatGridDatetime(row[k.field]): row[k.field]
              }
              </div>
            </CellItem>
          ):k.type == "timestamp" ? 
          (
            <CellItem key={k.field ?? j} type={k.type} hide={k.hide}  width={k.width } fontSize={"girdBodyFontSize"} alignment={k.alignment}>
              <div ref={k.key && rowRef}>
                { row[k.field]==undefined?"---":row[k.field].length == 19 ? formatGridTimeStamp(row[k.field]):row[k.field]
              }
              </div>
            </CellItem>
          ): k.type == "image" ? (
          <CellItem
            key={k.field ?? j}
            type={k.type}
            hide={k.hide}
            width={k.width}
            fontSize={"girdBodyFontSize"}
            alignment="center"
          >
            <div>
              {row[k.field] ? (
                <img
                  src={row[k.field]}
                  alt=""
                  style={{
                    width: k.imageWidth ?? 44,
                    height: k.imageHeight ?? 44,
                    borderRadius: 8,
                    objectFit: k.imageObjectFit ?? "cover",
                    display: "block",
                    verticalAlign: "middle",
                  }}
                />
              ) : (
                "—"
              )}
            </div>
          </CellItem>
          ):
         
          (
            <CellItem key={k.field ?? j} type={k.type} hide={k.hide} width={k.width } overflow={"hidden"} fontSize={"girdBodyFontSize"} alignment={k.alignment}>
              <div ref={k.key && rowRef}>
                { row[k.field]==undefined?"---": row[k.field].length<1?"---":row[k.field]
                //:row[k.field].length < 160   ? row[k.field]
                //  : isNaN(row[k.field]) ? row[k.field].substr(0, 160) + "..." : row[k.field]
              }
              </div>
            </CellItem>
          )
    )
  );
});
