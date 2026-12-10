// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVerificationInfoRequest extends $dara.Model {
  /**
   * @remarks
   * The logon name of the Resource Access Management (RAM) user.
   * 
   * This parameter is required. If you do not specify this parameter, the call fails and returns the error code `InvalidParameter.UserPrincipalName` (400).
   * 
   * @example
   * test@example.onaliyun.com
   */
  userPrincipalName?: string;
  static names(): { [key: string]: string } {
    return {
      userPrincipalName: 'UserPrincipalName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      userPrincipalName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

