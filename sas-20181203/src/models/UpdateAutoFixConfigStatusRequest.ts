// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateAutoFixConfigStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The resource ID (UUID string) of the automatic fix configuration. You can obtain this ID from the return value after a successful call to AddOrUpdateAutoFixConfig. If the configuration does not exist, the configNotExist error is returned.
   * 
   * This parameter is required.
   * 
   * @example
   * b3a1f8e2-6c4d-4e5f-9a8b-1c2d3e4f****
   */
  configId?: string;
  /**
   * @remarks
   * Specifies whether to enable the automatic fix configuration. Valid values:
   * - **0**: Disabled.
   * - **1**: Enabled.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  enable?: number;
  static names(): { [key: string]: string } {
    return {
      configId: 'ConfigId',
      enable: 'Enable',
    };
  }

  static types(): { [key: string]: any } {
    return {
      configId: 'string',
      enable: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

