
import { useContext } from 'react';
import DataGrid, { GridContext } from '.';
import { GridRow } from './GridRow';

export const DataGridWrapper = () => {
  const { rows, colums } = useContext(GridContext);
  const columns = colums
    .filter(col => !col.hide || col.key)
    .map(col => ({
      dataField: col.field,
      caption: col.header ?? col.field,
      width: col.width,
      alignment: col.alignment ?? 'left',
      cellRender: ({ data, rowIndex }) => (
        <GridRow row={data} index={rowIndex} />
      ),
    }));

  return (
    <DataGrid
      dataSource={rows}
      columns={columns}
      showBorders={true}
      rowAlternationEnabled={true}
      height={"600px"}         
      width={"100%"}
    >
      <Scrolling
        useNative={false}
        scrollByContent={true}
        scrollByThumb={true}
        showScrollbar={"onHover"}
        mode={"virtual"}    
      />
    </DataGrid>
  );
};