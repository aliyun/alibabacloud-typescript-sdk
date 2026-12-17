// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UnbindOutputBucketRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the output media bucket to detach. You can find it in the **MPS console** > **Workflow Management** > **Media Buckets**, or in the **OSS console** > **My Access Paths**.
   * 
   * This parameter is required.
   * 
   * @example
   * example-bucket-****
   */
  bucket?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      bucket: 'Bucket',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucket: 'string',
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

