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
   * The version number of the dashboard to publish externally. This value is a string representing a positive integer.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  dashboardVersion?: string;
  /**
   * @remarks
   * Pass the current Revision of the dashboard as-is for optimistic lock validation. Returns 409 Conflict.ResourceVersion if the value does not match.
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

