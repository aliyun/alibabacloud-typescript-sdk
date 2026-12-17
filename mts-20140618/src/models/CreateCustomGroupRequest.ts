// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCustomGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The custom type. Valid values:
   * 
   * - landmark: custom landmark.
   * 
   * - object: custom object.
   * 
   * This parameter is required.
   * 
   * @example
   * landmark
   */
  algorithm?: string;
  /**
   * @remarks
   * The description of the custom library. The description can be up to 128 bytes in length.
   * 
   * @example
   * For landmark testing
   */
  customGroupDescription?: string;
  /**
   * @remarks
   * The name of the custom library. The name can be up to 64 bytes in length.
   * 
   * This parameter is required.
   * 
   * @example
   * landmark test library
   */
  customGroupName?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      customGroupDescription: 'CustomGroupDescription',
      customGroupName: 'CustomGroupName',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      customGroupDescription: 'string',
      customGroupName: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

