// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateInstanceAccountRequest extends $dara.Model {
  /**
   * @remarks
   * The account password.
   * 
   * This parameter is required.
   * 
   * @example
   * Demo@123456
   */
  password?: string;
  /**
   * @remarks
   * The remark.
   * 
   * @example
   * This is the remark for test.
   */
  remark?: string;
  /**
   * @remarks
   * The account name.
   * 
   * This parameter is required.
   * 
   * @example
   * demouser
   */
  username?: string;
  static names(): { [key: string]: string } {
    return {
      password: 'password',
      remark: 'remark',
      username: 'username',
    };
  }

  static types(): { [key: string]: any } {
    return {
      password: 'string',
      remark: 'string',
      username: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

