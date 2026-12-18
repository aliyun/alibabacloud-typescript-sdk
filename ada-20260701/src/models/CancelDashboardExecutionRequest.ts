// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelDashboardExecutionRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the dashboard.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The ID of the query execution to be canceled.
   * 
   * This parameter is required.
   * 
   * @example
   * dqe_exampleOpaqueExecutionToken01
   */
  executionId?: string;
  static names(): { [key: string]: string } {
    return {
      dashboardId: 'DashboardId',
      executionId: 'ExecutionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboardId: 'string',
      executionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

