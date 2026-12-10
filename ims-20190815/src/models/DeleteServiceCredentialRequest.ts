// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteServiceCredentialRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the service credential.
   * 
   * This parameter is required.
   * 
   * @example
   * SC****************
   */
  serviceCredentialId?: string;
  /**
   * @remarks
   * The logon name of the Resource Access Management (RAM) user. If you do not specify this parameter, the service credential under the identity used to invoke the operation is deleted.
   * 
   * @example
   * test@example.onaliyun.com
   * 
   * **if can be null:**
   * false
   */
  userPrincipalName?: string;
  static names(): { [key: string]: string } {
    return {
      serviceCredentialId: 'ServiceCredentialId',
      userPrincipalName: 'UserPrincipalName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      serviceCredentialId: 'string',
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

