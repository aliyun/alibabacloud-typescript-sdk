// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPeripheralDriverSwitchStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The ownership type of the peripheral driver to query.
   * 
   * This parameter is required.
   * 
   * @example
   * WUYING
   */
  driverOwnerType?: string;
  static names(): { [key: string]: string } {
    return {
      driverOwnerType: 'DriverOwnerType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      driverOwnerType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

