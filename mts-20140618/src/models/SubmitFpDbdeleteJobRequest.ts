// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitFpDBDeleteJobRequest extends $dara.Model {
  /**
   * @remarks
   * The operation type. Valid values:
   * 
   * - **Purge**: clears the DNA library. This removes all content in the DNA library without deleting the library itself.
   * 
   * - **Delete**: deletes the DNA library. New fingerprint libraries with a modelId in the range of [11, 14] only support this operation.
   * 
   * - Default value: **Purge**.
   * 
   * @example
   * Purge
   */
  delType?: string;
  /**
   * @remarks
   * The ID of the DNA library. You can obtain the ID from the response parameters of the [Submit a DNA library creation job](https://help.aliyun.com/document_detail/170149.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 88c6ca184c0e47098a5b665e2a12****
   */
  fpDBId?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue, which is used to bind message notifications. You can obtain the ID by choosing **MPS console** > **Global settings** > **MPS queues**.
   * 
   * @example
   * fb712a6890464059b1b2ea7c8647****
   */
  pipelineId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The custom data. It supports Chinese and English characters, digits, and other characters, and can be up to 128 bytes in length.
   * 
   * @example
   * example data
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      delType: 'DelType',
      fpDBId: 'FpDBId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      delType: 'string',
      fpDBId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      userData: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

