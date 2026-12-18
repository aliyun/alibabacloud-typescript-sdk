// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDashboardExecutionResultRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the associated dashboard.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The query execution ID. This can be obtained from the `PinnedExecutionId` returned by `GetDashboard` when `IncludeContent=true`, or the `ExecutionId` returned by `ExecuteDashboardQueries`.
   * 
   * This parameter is required.
   * 
   * @example
   * dqe_exampleOpaqueExecutionToken01
   */
  executionId?: string;
  /**
   * @remarks
   * The maximum number of result rows to return per page. Valid values: 1 to 500. Default value: 100.
   * 
   * @example
   * 100
   */
  maxResults?: number;
  /**
   * @remarks
   * The `NextToken` (opaque pagination token) returned from the previous page. Do not specify this parameter for the first page query.
   * 
   * @example
   * eyJrIjoicmVzdWx0In0.0123456789abcdef012345
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      dashboardId: 'DashboardId',
      executionId: 'ExecutionId',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboardId: 'string',
      executionId: 'string',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

