// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAccessControlSettingsResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the current caller has permissions to update the tenant access control settings. Valid values:
   * - true: The caller has permissions to update the settings.
   * - false: The caller does not have permissions to update the settings.
   */
  canManage?: boolean;
  /**
   * @remarks
   * Indicates whether catalog visibility control is enabled. Valid values:
   * - true: Enabled.
   * - false: Disabled.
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

