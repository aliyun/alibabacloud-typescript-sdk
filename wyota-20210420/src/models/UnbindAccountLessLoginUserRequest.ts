// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnbindAccountLessLoginUserRequest extends $dara.Model {
  /**
   * @remarks
   * The serial number of the hardware terminal to dissociate.
   * 
   * @example
   * ODN49YQCPQYC****
   */
  serialNumber?: string;
  /**
   * @remarks
   * The unique identifier of the terminal to dissociate.
   * 
   * @example
   * 04873D3898B51A7DF2455C1E1DC9****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      serialNumber: 'SerialNumber',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      serialNumber: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

