// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BindAccountLessLoginUserRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the user to be bound.
   * 
   * @example
   * user-001
   */
  endUserId?: string;
  /**
   * @remarks
   * The serial number of the hardware terminal to which the passwordless logon user is to be bound.
   * 
   * @example
   * ODN49YQCPQYC****
   */
  serialNumber?: string;
  /**
   * @remarks
   * The unique identifier of the terminal to which the passwordless logon user is to be bound.
   * 
   * @example
   * 04873D3898B51A7DF2455C1E1DC9****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      endUserId: 'EndUserId',
      serialNumber: 'SerialNumber',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endUserId: 'string',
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

