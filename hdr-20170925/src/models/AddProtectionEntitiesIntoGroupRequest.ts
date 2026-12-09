// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddProtectionEntitiesIntoGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The agent port.
   * 
   * @example
   * 9080
   */
  agentPort?: number;
  /**
   * @remarks
   * Specifies whether to enable deletion protection. Valid values:
   * - true: Enabled.
   * - false: Disabled.
   */
  deletionProtection?: boolean;
  /**
   * @remarks
   * The ID of the protection group.
   * 
   * This parameter is required.
   * 
   * @example
   * pg-0000000000001
   */
  groupId?: string;
  /**
   * @remarks
   * The ECS instance IDs. Separate multiple IDs with commas. You can specify up to 10 IDs.
   * 
   * @example
   * i-0000000000001
   */
  instanceIds?: string;
  /**
   * @remarks
   * The ID of the storage set. Specify the storage set to be used by drill cloud disks.
   * 
   * @example
   * ss-0000000000001
   */
  storageSetId?: string;
  /**
   * @remarks
   * The partition number of the storage set.
   * 
   * @example
   * 1
   */
  storageSetPartitionNumber?: number;
  static names(): { [key: string]: string } {
    return {
      agentPort: 'AgentPort',
      deletionProtection: 'DeletionProtection',
      groupId: 'GroupId',
      instanceIds: 'InstanceIds',
      storageSetId: 'StorageSetId',
      storageSetPartitionNumber: 'StorageSetPartitionNumber',
    };
  }

  static types(): { [key: string]: any } {
    return {
      agentPort: 'number',
      deletionProtection: 'boolean',
      groupId: 'string',
      instanceIds: 'string',
      storageSetId: 'string',
      storageSetPartitionNumber: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

