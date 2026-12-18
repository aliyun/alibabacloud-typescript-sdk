// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteDashboardRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the dashboard to delete.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * Specifies the current `Revision` of the dashboard for optimistic locking validation. If the value does not match, a `409 Conflict.ResourceVersion` error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.3
   */
  expectedRevision?: string;
  static names(): { [key: string]: string } {
    return {
      dashboardId: 'DashboardId',
      expectedRevision: 'ExpectedRevision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboardId: 'string',
      expectedRevision: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

