// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCustomEntityRequest extends $dara.Model {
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
   * The additional information about the custom entity. The value is a JSON string and can be up to 256 bytes in length.
   * 
   * @example
   * { "finegrainName":"examplName" }
   */
  customEntityInfo?: string;
  /**
   * @remarks
   * The name of the custom entity. The name can be up to 64 bytes in length.
   * 
   * This parameter is required.
   * 
   * @example
   * Custom Library Entity Name
   */
  customEntityName?: string;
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
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      algorithm: 'Algorithm',
      customEntityInfo: 'CustomEntityInfo',
      customEntityName: 'CustomEntityName',
      customGroupId: 'CustomGroupId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      algorithm: 'string',
      customEntityInfo: 'string',
      customEntityName: 'string',
      customGroupId: 'string',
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

