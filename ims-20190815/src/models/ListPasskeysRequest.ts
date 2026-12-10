// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListPasskeysRequest extends $dara.Model {
  /**
   * @remarks
   * The logon name of the RAM user. A user identifier is required when you call this operation. Specify this parameter when you use the parameters in this document. If this parameter is not provided, the operation returns `MissingUserIdOrUserPrincipalName`.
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

