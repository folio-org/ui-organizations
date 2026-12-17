import React from 'react';

import {
  RESULT_COUNT_INCREMENT,
  usePagination,
} from '@folio/stripes-acq-components';

import OrganizationsList from './OrganizationsList';
import { useOrganizations } from './hooks';
import { LIST_IGNORED_QUERY_PARAMS } from './utils';

const resetData = () => {};

export const OrganizationsListContainer = () => {
  const {
    pagination,
    changePage,
    refreshPage,
  } = usePagination(
    { limit: RESULT_COUNT_INCREMENT, offset: 0 },
    { ignoredSearchParams: LIST_IGNORED_QUERY_PARAMS },
  );
  const {
    organizations,
    totalRecords,
    isFetching,
  } = useOrganizations({ pagination });

  return (
    <OrganizationsList
      onNeedMoreData={changePage}
      resetData={resetData}
      organizationsCount={totalRecords}
      isLoading={isFetching}
      organizations={organizations}
      refreshList={refreshPage}
      pagination={pagination}
    />
  );
};

export default OrganizationsListContainer;
