// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RestoreDashboardVersionRequest extends $dara.Model {
  /**
   * @remarks
   * The unique identifier of the target dashboard.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef
   */
  dashboardId?: string;
  /**
   * @remarks
   * The historical version number to restore. The value is a positive integer string.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  dashboardVersion?: string;
  /**
   * @remarks
   * The current `Revision` of the dashboard, which is passed as-is for optimistic locking validation. If the value does not match, a `409 Conflict.ResourceVersion` error is returned.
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
      dashboardVersion: 'DashboardVersion',
      expectedRevision: 'ExpectedRevision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dashboardId: 'string',
      dashboardVersion: 'string',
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

