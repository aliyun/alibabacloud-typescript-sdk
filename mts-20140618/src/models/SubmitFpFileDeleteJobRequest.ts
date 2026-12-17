// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class SubmitFpFileDeleteJobRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the files to be deleted. Separate multiple IDs with commas (,). You can delete up to 200 files at a time. You can obtain the IDs from the response parameters of [Query the file list of a DNA library](https://help.aliyun.com/document_detail/209266.html).
   * 
   * @example
   * 41e6536e4f2250e2e9bf26cdea19****
   */
  fileIds?: string;
  /**
   * @remarks
   * The ID of the DNA library. You can obtain the ID from the response parameters of [Submit a DNA library creation job](https://help.aliyun.com/document_detail/170149.html).
   * 
   * This parameter is required.
   * 
   * @example
   * 88c6ca184c0e432bbf5b665e2a15****
   */
  fpDBId?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The ID of the MPS queue, which is used to bind message notifications. You can obtain the ID by navigating to **MPS Console** > **Global Settings** > **MPS Queues**.
   * 
   * @example
   * ed450ea0bfbd41e29f80a401fb4d****
   */
  pipelineId?: string;
  /**
   * @remarks
   * The primary keys of the files to be deleted. Separate multiple primary keys with commas (,). You can delete up to 200 files at a time. You can obtain the primary keys from the response parameters of [Query the file list of a DNA library](https://help.aliyun.com/document_detail/209266.html).
   * 
   * > This parameter is currently supported only in the China (Beijing), China (Hangzhou), and China (Shanghai) regions.
   * 
   * @example
   * 24e0fba7188fae707e146esa54****
   */
  primaryKeys?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The custom user data, which supports Chinese and English characters and digits. The maximum length is 128 bytes.
   * 
   * @example
   * example data
   */
  userData?: string;
  static names(): { [key: string]: string } {
    return {
      fileIds: 'FileIds',
      fpDBId: 'FpDBId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pipelineId: 'PipelineId',
      primaryKeys: 'PrimaryKeys',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      userData: 'UserData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileIds: 'string',
      fpDBId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pipelineId: 'string',
      primaryKeys: 'string',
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

