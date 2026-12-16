// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateIdentifyCredentialShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * Required when creating an identity credential. You must specify `UserId` (the DataWorks user ID of the target user), `UserType`, and `DataSource`. In `DataSource`, `Type`, `Role`, `UserName`, `Password`, and `InstanceId` are required.
   * 
   * @example
   * {
   *   "UserId": "1234567890123456",
   *   "UserType": "SubAccount",
   *   "DataSource": {
   *     "Type": "starrocks",
   *     "Role": "RegularUser",
   *     "UserName": "example_user",
   *     "Password": "Example-Password-123!",
   *     "InstanceId": "710000000001"
   *   }
   * }
   */
  identifyCredentialShrink?: string;
  static names(): { [key: string]: string } {
    return {
      identifyCredentialShrink: 'IdentifyCredential',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identifyCredentialShrink: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

