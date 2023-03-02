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
  fetchData?: () => void;
  hasPagination: boolean;
  pagination?: Pagination;
  setPagination?: React.Dispatch<React.SetStateAction<Pagination>>;
}

const DataTableSolicitation = ({
  tableHeader,
  tableData,
  columns,
  fetchData,
  hasPagination,
  pagination,
  setPagination,
}: Props) => {
  const [orderBy, setOrderBy] = useState<Order>({ by: '', ascendent: false });

  useEffect(() => {
    fetchData?.();
  }, []);

  return (
    <Div as="table" width="100%">
      <Header
        tableHeader={tableHeader}
        orderBy={orderBy}
        setOrderBy={setOrderBy}
      />
      <Body columns={columns} tableData={tableData} />
      {hasPagination && (
        <Footer
          pagination={pagination!}
          setPagination={setPagination!}
          fetchData={fetchData}
        />
      )}
    </Div>
  );
};

export default DataTableSolicitation;
