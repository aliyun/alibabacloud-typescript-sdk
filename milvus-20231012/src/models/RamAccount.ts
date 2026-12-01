// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RamAccount extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the RAM user can be bound.
   * 
   * @example
   * true
   */
  bindable?: boolean;
  /**
   * @remarks
   * The display name.
   * 
   * @example
   * Test User
   */
  displayName?: string;
  /**
   * @remarks
   * The Alibaba Cloud UID.
   * 
   * @example
   * 1234567890123456
   */
  uid?: string;
  /**
   * @remarks
   * The RAM username.
   * 
   * @example
   * test-user
   */
  userName?: string;
  static names(): { [key: string]: string } {
    return {
      bindable: 'bindable',
      displayName: 'displayName',
      uid: 'uid',
      userName: 'userName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bindable: 'boolean',
      displayName: 'string',
      uid: 'string',
      userName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

