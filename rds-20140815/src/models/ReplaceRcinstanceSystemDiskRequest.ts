// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReplaceRCInstanceSystemDiskRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the image used to reinstall the operating system.
   * 
   * @example
   * m-2zec4lvlhcdkyd13****
   */
  imageId?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * rc-m5ei7b1w38w2l91x****
   */
  instanceId?: string;
  /**
   * @remarks
   * A reserved parameter. This parameter is not supported.
   * 
   * @example
   * None
   */
  isLocalDisk?: boolean;
  /**
   * @remarks
   * The name of the new key pair. If you do not specify this parameter, you must configure a key pair after the operating system is reinstalled.
   * 
   * @example
   * testKeyPairName
   */
  keyPairName?: string;
  /**
   * @remarks
   * The new logon password for the RDS Custom instance. If you do not specify this parameter, you must set a logon password after the operating system is reinstalled.
   * 
   * - The password must be 8 to 30 characters in length.
   * - The password must contain characters from at least three of the following categories: uppercase letters, lowercase letters, digits, and special characters. Special characters include: ()`~!@#$%^&*-_+=.
   * 
   * @example
   * testPassword
   */
  password?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-beijing
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      imageId: 'ImageId',
      instanceId: 'InstanceId',
      isLocalDisk: 'IsLocalDisk',
      keyPairName: 'KeyPairName',
      password: 'Password',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageId: 'string',
      instanceId: 'string',
      isLocalDisk: 'boolean',
      keyPairName: 'string',
      password: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

