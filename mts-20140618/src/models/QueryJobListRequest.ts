// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryJobListRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the transcoding jobs.
   * - You can specify up to 10 IDs at a time. Separate multiple IDs with commas (,).
   * - You can obtain the IDs from **Job Management** in the [ApsaraVideo Media Processing console](https://mps.console.aliyun.com/overview) or from the response parameters of the [Submit a transcoding job](https://help.aliyun.com/document_detail/29226.html) operation.
   * 
   * > If you do not specify this parameter, the `InvalidParameter` error code is returned.
   * 
   * @example
   * bb558c1cc25b45309aab5be44d19****,d1ce4d3efcb549419193f50f1fcd****
   */
  jobIds?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      jobIds: 'JobIds',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobIds: 'string',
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

