// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListApprovalsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of approvals to return per page. Valid values: 1 to 100. Default value: 10.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Omit this parameter for the first query. For subsequent queries, pass the NextToken value returned from the previous page as is. If you change the region, account, caller principal, query view, or status filter, restart the query from the first page. The example is desensitized.
   * 
   * @example
   * QVJDLnsiYmVmb3Jl****
   */
  nextToken?: string;
  /**
   * @remarks
   * The status filter for approvals. If you omit this parameter, approvals of all statuses are queried. Valid values:
   * - PENDING: The approval is pending.
   * - APPROVED: The approval has been approved.
   * - REJECTED: The approval has been rejected.
   * - RECALLED: The approval has been recalled.
   * - EXPIRED: The approval has expired.
   * 
   * @example
   * PENDING
   */
  statusFilter?: string;
  /**
   * @remarks
   * The query view. Valid values:
   * - MyApprovals: Queries approvals initiated by the current principal.
   * - MyAssignedApprovals: Queries approvals assigned to the current principal.
   * - AllApprovals: Queries all approvals of the current tenant. Requires appropriate permissions.
   * 
   * This parameter is required.
   * 
   * @example
   * MyApprovals
   */
  viewType?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      statusFilter: 'StatusFilter',
      viewType: 'ViewType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      nextToken: 'string',
      statusFilter: 'string',
      viewType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

