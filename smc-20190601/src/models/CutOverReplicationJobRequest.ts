// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CutOverReplicationJobRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the incremental migration job.
   * 
   * This parameter is required.
   * 
   * @example
   * j-bp1fnx5y3djc4cop****
   */
  jobId?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * Specifies whether to perform a final full data migration. Valid values:
   * 
   * - true: Performs a final full data migration.
   * 
   * - false: Does not perform a final full data migration.
   * 
   * Default value: false.
   * 
   * @example
   * false
   */
  syncData?: boolean;
  static names(): { [key: string]: string } {
    return {
      jobId: 'JobId',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      syncData: 'SyncData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jobId: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      syncData: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

