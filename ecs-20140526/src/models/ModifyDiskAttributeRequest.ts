// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyDiskAttributeRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable the performance burst feature for a disk that supports this feature. Valid values:
   * 
   * - true: yes.
   * - false: no.
   * 
   * > An error is returned if you specify any value for a disk that does not support the performance burst feature.
   * 
   * @example
   * false
   */
  burstingEnabled?: boolean;
  /**
   * @remarks
   * Specifies whether to delete the automatic snapshots of the disk when the disk is deleted. Valid values:
   * 
   * - true: Deletes the automatic snapshots.
   * 
   * - false: Retains the automatic snapshots.
   * 
   * Default value: null. A value of null indicates that the current value is not changed.
   * 
   * @example
   * false
   */
  deleteAutoSnapshot?: boolean;
  /**
   * @remarks
   * Specifies whether to release the disk when the instance is released. Default value: null. A value of null indicates that the current value is not changed.
   * 
   * <props="china">This parameter is not supported for disks that have the multi-attach feature enabled.
   * 
   * An error is returned if you set the DeleteWithInstance parameter to false in the following scenarios: 
   *          
   * - The disk category is local disk (ephemeral).  
   * - The disk category is basic disk (cloud) and the disk is not removable (Portable=false).  
   * 
   * >Warning: If you set this parameter to false, the disk is still released when the attached ECS instance is released due to security locks (with "LockReason" : "security" in OperationLocks), regardless of the DeleteWithInstance setting.
   * 
   * @example
   * false
   */
  deleteWithInstance?: boolean;
  /**
   * @remarks
   * The disk description. The description must be 2 to 256 characters in length and cannot start with http:// or https://.
   * 
   * @example
   * TestDescription
   */
  description?: string;
  /**
   * @remarks
   * The ID of the disk whose attributes you want to modify.
   * > You cannot specify both DiskId and DiskIds.N at the same time. Specify one of them based on your needs.
   * 
   * @example
   * d-bp1famypsnar20bv****
   */
  diskId?: string;
  /**
   * @remarks
   * The IDs of the disks whose attributes you want to modify. Valid values of N: 0 to 100.
   * > You cannot specify both DiskId and DiskIds.N at the same time. Specify one of them based on your needs.
   * 
   * @example
   * ["d-bp1famypsnar20bv****"]
   */
  diskIds?: string[];
  /**
   * @remarks
   * The disk name. The name must be 2 to 128 characters in length and can contain letters and digits in Unicode. It can also contain colons (:), underscores (_), periods (.), and hyphens (-).
   * 
   * @example
   * MyDiskName
   */
  diskName?: string;
  /**
   * @remarks
   * Specifies whether to enable the automatic snapshot policy feature for the disk. Valid values:
   * 
   * - true: Enables the feature.
   * - false: Disables the feature.
   * 
   * Default value: null. A value of null indicates that the current value is not changed.
   * 
   * > **[Deprecated]** This parameter is deprecated. The automatic snapshot policy feature is enabled by default for newly created disks. You only need to apply an automatic snapshot policy to the disk to use this feature.
   * 
   * @example
   * true
   */
  enableAutoSnapshot?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/25609.html) operation to query the most recent region list.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  static names(): { [key: string]: string } {
    return {
      burstingEnabled: 'BurstingEnabled',
      deleteAutoSnapshot: 'DeleteAutoSnapshot',
      deleteWithInstance: 'DeleteWithInstance',
      description: 'Description',
      diskId: 'DiskId',
      diskIds: 'DiskIds',
      diskName: 'DiskName',
      enableAutoSnapshot: 'EnableAutoSnapshot',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      burstingEnabled: 'boolean',
      deleteAutoSnapshot: 'boolean',
      deleteWithInstance: 'boolean',
      description: 'string',
      diskId: 'string',
      diskIds: { 'type': 'array', 'itemType': 'string' },
      diskName: 'string',
      enableAutoSnapshot: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.diskIds)) {
      $dara.Model.validateArray(this.diskIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

