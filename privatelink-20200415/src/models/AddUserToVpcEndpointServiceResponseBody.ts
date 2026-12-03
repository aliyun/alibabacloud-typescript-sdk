// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddUserToVpcEndpointServiceResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0ED8D006-F706-4D23-88ED-E11ED28DCAC0
   */
  requestId?: string;
  /**
   * @remarks
   * The service whitelist in ARN format that is added in this authorization.
   * 
   * @example
   * acs:ram:*::*
   */
  userARN?: string;
  /**
   * @remarks
   * The service whitelist in UID format that is added in this authorization.
   * 
   * @example
   * 12345678
   */
  userId?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      userARN: 'userARN',
      userId: 'userId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      userARN: 'string',
      userId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

