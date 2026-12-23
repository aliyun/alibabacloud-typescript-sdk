// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteCloudVendorAccountAKRequest extends $dara.Model {
  /**
   * @remarks
   * The unique ID of the AccessKey (AK).
   * 
   * > You can call the [DescribeCloudVendorAccountAKList](~~DescribeCloudVendorAccountAKList~~) operation to obtain the AuthId.
   * > -
   * 
   * This parameter is required.
   * 
   * @example
   * 2363
   */
  authId?: number;
  /**
   * @remarks
   * The list of modules associated with the AK.
   */
  authModules?: string[];
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      authId: 'AuthId',
      authModules: 'AuthModules',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authId: 'number',
      authModules: { 'type': 'array', 'itemType': 'string' },
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.authModules)) {
      $dara.Model.validateArray(this.authModules);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

