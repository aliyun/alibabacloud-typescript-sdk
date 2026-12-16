// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { IdentifyCredential } from "./IdentifyCredential";


export class CreateIdentifyCredentialRequest extends $dara.Model {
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
  identifyCredential?: IdentifyCredential;
  static names(): { [key: string]: string } {
    return {
      identifyCredential: 'IdentifyCredential',
    };
  }

  static types(): { [key: string]: any } {
    return {
      identifyCredential: IdentifyCredential,
    };
  }

  validate() {
    if(this.identifyCredential && typeof (this.identifyCredential as any).validate === 'function') {
      (this.identifyCredential as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

