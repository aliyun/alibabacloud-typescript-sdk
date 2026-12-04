// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PrecheckDuckDBDependencyRequest extends $dara.Model {
  /**
   * @remarks
   * The instance ID of the primary instance.
   * 
   * This parameter is required.
   * 
   * @example
   * pgm-2zegy5pdkg58****
   */
  DBInstanceId?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The target node mode for the precheck. Valid values:
   * - primary: the primary node.
   * - readOnly: a read-only node.
   * 
   * Default value: readOnly.
   * 
   * @example
   * readOnly
   */
  targetMode?: string;
  static names(): { [key: string]: string } {
    return {
      DBInstanceId: 'DBInstanceId',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      targetMode: 'TargetMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBInstanceId: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      targetMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

