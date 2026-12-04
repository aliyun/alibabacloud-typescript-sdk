// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePeripheralDriverSwitchStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The driver ownership type for which to set the peripheral driver switch status.
   * 
   * This parameter is required.
   * 
   * @example
   * WUYING
   */
  driverOwnerType?: string;
  /**
   * @remarks
   * The peripheral driver switch status to set. Valid values:
   * - ENABLED: Enabled.
   * - DISABLED: Disabled.
   * 
   * This parameter is required.
   * 
   * @example
   * ENABLED
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      driverOwnerType: 'DriverOwnerType',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      driverOwnerType: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

