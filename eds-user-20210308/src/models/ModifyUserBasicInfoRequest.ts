// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyUserBasicInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The channel.
   * 
   * @example
   * ENTERPRISE
   */
  businessChannel?: string;
  /**
   * @remarks
   * The email address of the convenience account.
   * 
   * @example
   * username@example.com
   */
  email?: string;
  /**
   * @remarks
   * The username of the convenience account.
   * 
   * This parameter is required.
   * 
   * @example
   * alice
   */
  endUserId?: string;
  /**
   * @remarks
   * The phone number of the convenience account.
   * 
   * @example
   * 1381111****
   */
  phone?: string;
  /**
   * @remarks
   * The actual nickname of the convenience account.
   * 
   * @example
   * John Doe
   */
  realNickName?: string;
  /**
   * @remarks
   * The remarks for the convenience account.
   * 
   * @example
   * R&D department account
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      businessChannel: 'BusinessChannel',
      email: 'Email',
      endUserId: 'EndUserId',
      phone: 'Phone',
      realNickName: 'RealNickName',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      businessChannel: 'string',
      email: 'string',
      endUserId: 'string',
      phone: 'string',
      realNickName: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

