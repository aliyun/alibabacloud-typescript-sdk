// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateFpShotDBRequest extends $dara.Model {
  /**
   * @remarks
   * The configuration of the fingerprint library. Default value: empty. You can customize the configuration. The value is a JSON string.
   * 
   * @example
   * null
   */
  config?: string;
  /**
   * @remarks
   * The description of the DNA library.
   * 
   * @example
   * This is a text DNA library
   */
  description?: string;
  /**
   * @remarks
   * The model ID of the DNA library.
   * 
   * - The model ID for text DNA is **11** (deprecated).
   * 
   * - The model ID for video DNA is **12**.
   * 
   * - The model ID for audio DNA is **13**.
   * 
   * - The model ID for image DNA is **14** (deprecated).
   * 
   * @example
   * 12
   */
  modelId?: number;
  /**
   * @remarks
   * The name of the DNA library.
   * 
   * This parameter is required.
   * 
   * @example
   * example name
   */
  name?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      config: 'Config',
      description: 'Description',
      modelId: 'ModelId',
      name: 'Name',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      config: 'string',
      description: 'string',
      modelId: 'number',
      name: 'string',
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

