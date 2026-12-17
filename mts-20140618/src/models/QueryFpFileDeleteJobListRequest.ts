// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryFpFileDeleteJobListRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the DNA deletion jobs. You can obtain the IDs from the response parameters of the [Submit a DNA file deletion job](https://help.aliyun.com/document_detail/209274.html) operation. Separate multiple IDs with commas (,). If this parameter is left empty, a list of the 20 most recent jobs is returned.
   * 
   * @example
   * d98459323c024947a104f6a50cbf****,c2dc694696f1441591c5012a73c1****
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

