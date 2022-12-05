import React, { useEffect, useState } from 'react';
import Header from './Header';
import Body from './Body';
import Footer from './Footer';
import { Order, Pagination, TableHeader } from './types';
import Div from '../../styled/Containers/Div';

export interface Props {
  tableHeader: Array<TableHeader>;
  tableData: Array<any>;
  columns: Array<string>;
  fetchData: () => void;
  pagination: Pagination;
  setPagination: React.Dispatch<React.SetStateAction<Pagination>>;
}

const DataTable = ({
  tableHeader,
  tableData,
  columns,
  fetchData,
  pagination,
  setPagination,
}: Props) => {
  const [orderBy, setOrderBy] = useState<Order>({ by: '', ascendent: false });

  const data = tableData.slice(
    10 * (pagination.currentPage - 1),
    10 * pagination.currentPage,
  );

  const order = () => {
    if (orderBy.by && orderBy.ascendent) {
      data.sort((a, b) => {
        if (a[orderBy.by] < b[orderBy.by]) return -1;

        if (b[orderBy.by] < a[orderBy.by]) return 1;

        return 0;
      });
    } else if (orderBy.by && !orderBy.ascendent) {
      data.sort((a, b) => {
        if (a[orderBy.by] > b[orderBy.by]) return -1;

        if (b[orderBy.by] > a[orderBy.by]) return 1;

        return 0;
      });
    }
  };

  order();

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <Div as="table" width="100%">
      <Header
        tableHeader={tableHeader}
        orderBy={orderBy}
        setOrderBy={setOrderBy}
      />
      <Body columns={columns} tableData={data} />
      <Footer
        pagination={pagination}
        setPagination={setPagination}
        fetchData={fetchData}
      />
    </Div>
  );
};

export default DataTable;
