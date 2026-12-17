import React from 'react';
import { render, screen } from '@folio/jest-config-stripes/testing-library/react';
import { usePagination } from '@folio/stripes-acq-components';

import { organization } from 'fixtures';

import { OrganizationsListContainer } from './OrganizationsListContainer';
import { useOrganizations } from './hooks';

jest.mock('@folio/stripes-acq-components', () => ({
  ...jest.requireActual('@folio/stripes-acq-components'),
  usePagination: jest.fn(() => ({})),
}));
jest.mock('./OrganizationsList', () => jest.fn().mockReturnValue('OrganizationsList'));
jest.mock('./hooks/useOrganizations', () => ({
  useOrganizations: jest.fn(),
}));

const renderOrganizationsListContainer = (props = {}) => render(
  <OrganizationsListContainer
    {...props}
  />,
);

describe('OrganizationsListContainer', () => {
  beforeEach(() => {
    usePagination.mockClear();
    useOrganizations
      .mockClear()
      .mockReturnValue({ organization, totalRecords: organization.length });
  });

  it('should display OrganizationsList', () => {
    renderOrganizationsListContainer();

    expect(screen.getByText('OrganizationsList')).toBeDefined();
  });

  it('should ignore pane URL state when detecting pagination changes', () => {
    renderOrganizationsListContainer();

    expect(usePagination).toHaveBeenCalledWith(
      expect.any(Object),
      { ignoredSearchParams: ['layer'] },
    );
  });

  it('should load organizations list via \'useOrganizations\'', () => {
    renderOrganizationsListContainer();

    expect(useOrganizations).toHaveBeenCalled();
  });
});
