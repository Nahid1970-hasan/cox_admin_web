import styled from "styled-components";
import DataGrid from "../components/DataGrid";

/**
 * Same as DataGrid with client-side pagination + footer (rows per page, page controls).
 * Use with AdminPageFill / AdminGridStretch for full-height scroll above the pagination bar.
 */
export function AdminDataGrid(props) {
  return <DataGrid paginate defaultPageSize={10} pageSizeOptions={[10, 25, 50, 100]} {...props} />;
}

/**
 * Fills the scrollable main area under the page bar so DataGrid can use flex + fillHeight
 * and match the full-width table layout (User Setup / Projects style).
 */
export const AdminPageFill = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  width: 100%;
  max-width: 100%;
`;

/** Flex region that grows so DataGrid fillHeight can scroll inside the viewport. */

