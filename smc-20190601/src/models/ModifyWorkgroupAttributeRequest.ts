// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyWorkgroupAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * The new description of the workgroup. The description must be 2 to 256 characters in length and cannot start with `http://` or `https://`.
   * 
   * @example
   * test
   */
  description?: string;
  /**
   * @remarks
   * The workgroup name. The name must meet the following requirements:
   * 
   * - The name must be unique.
   * - The name must be 2 to 64 characters in length. It must start with a letter or a Chinese character and cannot start with `http://` or `https://`. It can contain digits, half-width colons (:), periods (.), underscores (_), and hyphens (-).
   * 
   * @example
   * testMigrationTaskName
   */
  name?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The workgroup ID.
   * 
   * This parameter is required.
   * 
   * @example
   * w-bp10geepnj916e3d****
   */
  workgroupId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      name: 'Name',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      workgroupId: 'WorkgroupId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      name: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      workgroupId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

