// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUserDeviceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the terminal device. Valid values:
   * - [GetUserDevice](~~GetUserDevice~~): Queries the details of a user terminal device.
   * - [ListUserDevices](~~ListUserDevices~~): Queries user terminal devices in batches.
   * 
   * This parameter is required.
   * 
   * @example
   * 36efa42d-2c32-c4dc-e3fc-8541e33a****
   */
  deviceTag?: string;
  static names(): { [key: string]: string } {
    return {
      deviceTag: 'DeviceTag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deviceTag: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

