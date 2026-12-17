// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RegisterCustomViewRequest extends $dara.Model {
  /**
   * @remarks
   * The custom type. Valid values:
   * - landmark: custom landmark.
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
   * The ID of the custom entity.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  customEntityId?: string;
  /**
   * @remarks
   * The ID of the custom library.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  customGroupId?: string;
  /**
   * @remarks
   * The URL of the image.
   */
  imageUrl?: string;
  /**
   * @remarks
   * The custom label text prompt.
   * 
   * @example
   * Little sister to the mobile phone live
   */
  labelPrompt?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      customEntityId: 'CustomEntityId',
      customGroupId: 'CustomGroupId',
      imageUrl: 'ImageUrl',
      labelPrompt: 'LabelPrompt',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      customEntityId: 'string',
      customGroupId: 'string',
      imageUrl: 'string',
      labelPrompt: 'string',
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

