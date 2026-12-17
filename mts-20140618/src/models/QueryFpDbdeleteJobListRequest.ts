// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class QueryFpDBDeleteJobListRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the jobs that clear or delete DNA libraries. You can obtain the IDs from the response parameters of [Submit a job to clear or delete a DNA library](https://help.aliyun.com/document_detail/209341.html). Separate multiple IDs with commas (,). If this parameter is left empty, a list of the latest 20 jobs is returned.
   * 
   * @example
   * 2288c6ca184c0e47098a5b665e2a12****,78dc866518b843259669df58ed30****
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

