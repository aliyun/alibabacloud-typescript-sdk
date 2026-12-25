// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyStorageBundleRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the gateway cluster. The description cannot exceed 128 characters in length.
   * 
   * @example
   * For testing
   */
  description?: string;
  /**
   * @remarks
   * The name of the gateway cluster. The name must be 1 to 60 characters in length. It can contain letters, Chinese characters, digits, periods (.), underscores (_), and hyphens (-). The name must start with a letter or a Chinese character.
   * 
   * This parameter is required.
   * 
   * @example
   * alex-123***
   */
  name?: string;
  securityToken?: string;
  /**
   * @remarks
   * The ID of the gateway cluster.
   * 
   * This parameter is required.
   * 
   * @example
   * sb-000ibk4xrlr03qrjr***
   */
  storageBundleId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      securityToken: 'SecurityToken',
      storageBundleId: 'StorageBundleId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      securityToken: 'string',
      storageBundleId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

