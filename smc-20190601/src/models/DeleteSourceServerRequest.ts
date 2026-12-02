// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteSourceServerRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to force delete the migration source. Valid values:
   * - true: Force deletes the migration source, the associated migration tasks, and the intermediate resources of the tasks.
   * - false: The migration source cannot be deleted if it is associated with a migration task.
   * 
   * @example
   * true
   */
  force?: boolean;
  ownerId?: number;
  resourceOwnerAccount?: string;
  /**
   * @remarks
   * The ID of the migration source.
   * 
   * This parameter is required.
   * 
   * @example
   * s-bp17m1vi6x20c6g6****
   */
  sourceId?: string;
  static names(): { [key: string]: string } {
    return {
      force: 'Force',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      sourceId: 'SourceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      force: 'boolean',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      sourceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

