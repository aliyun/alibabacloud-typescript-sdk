// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAccessControlSettingsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the current caller has permissions to update the tenant access control settings. A value of true indicates that the caller has the permissions, and a value of false indicates that the caller does not.
   */
  canManage?: boolean;
  /**
   * @remarks
   * Indicates whether catalog visibility control is enabled. A value of true indicates that it is enabled, and a value of false indicates that it is disabled.
   */
  catalogVisibilityEnabled?: boolean;
  static names(): { [key: string]: string } {
    return {
      canManage: 'canManage',
      catalogVisibilityEnabled: 'catalogVisibilityEnabled',
    };
  }

  static types(): { [key: string]: any } {
    return {
      canManage: 'boolean',
      catalogVisibilityEnabled: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

