// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublishDashboardVersionRequest extends $dara.Model {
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
   * The dashboard version number to publish. The value is a positive integer string.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  dashboardVersion?: string;
  /**
   * @remarks
   * Pass the current Revision of the dashboard as is for optimistic locking validation. Returns 409 Conflict.ResourceVersion if the value does not match.
   * 
   * This parameter is required.
   * 
   * @example
   * dash_0123456789abcdef0123456789abcdef.2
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

