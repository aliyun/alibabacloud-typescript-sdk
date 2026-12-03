// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SetLocationInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The location remark set for the terminal.
   * 
   * @example
   * Hangzhou
   */
  locationInfo?: string;
  /**
   * @remarks
   * The serial number of the hardware terminal for which to set the location remark.
   * 
   * @example
   * ODN49YQCPQYC****
   */
  serialNumber?: string;
  static names(): { [key: string]: string } {
    return {
      locationInfo: 'LocationInfo',
      serialNumber: 'SerialNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      locationInfo: 'string',
      serialNumber: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

