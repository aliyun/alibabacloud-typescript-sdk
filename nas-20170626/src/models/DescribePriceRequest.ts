// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePriceRequest extends $dara.Model {
  /**
   * @remarks
   * The capacity of the file system. Unit: GiB. The value must be a positive integer and meet the capacity constraints (minimum, maximum, and step size) of the corresponding StorageType.
   * 
   * The minimum capacity is 500 GiB for General-purpose NAS, 100 GiB for Extreme NAS, and 10240 GiB for General-purpose CPFS. For CPFS for Lingjun, the capacity tiers vary based on StorageType. You can call DescribeSpecifications to query the capacity tiers.
   * 
   * This parameter is required.
   * 
   * @example
   * 500
   */
  capacity?: number;
  /**
   * @remarks
   * Specifies whether to perform a trial calculation (lightweight price inquiry). Valid values:
   * - true: Trial calculation mode. Only the display price is returned as an estimated bill. Price.Order.OrderLines.ModuleInstance and Price.Rules are empty arrays. This mode is applicable to pure display scenarios such as calculators.
   * - false (default): Order price inquiry mode. The pricing result is completely consistent with the order placement process, and the billing module details and discount rules are returned.
   * 
   * Neither mode verifies inventory.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to enable lifecycle management rules. Default value: false. This parameter is supported only for Capacity NAS.
   * 
   * @example
   * false
   */
  enableLifecycleRules?: boolean;
  /**
   * @remarks
   * Specifies whether to enable the recycle bin feature. Default value: false.
   * 
   * @example
   * false
   */
  enableRecycleBin?: boolean;
  /**
   * @remarks
   * The encryption type of the file system. Valid values:
   * - 0 (default): Not encrypted.
   * - 1: NAS-managed key. Supported when FileSystemType is set to standard or extreme.
   * - 2: Custom Key (KMS). Supported when FileSystemType is set to standard or extreme.
   * 
   * @example
   * 0
   */
  encryptType?: number;
  /**
   * @remarks
   * The file system type. Valid values:
   * - standard: General-purpose NAS.
   * - extreme: Extreme NAS.
   * - cpfs: General-purpose CPFS.
   * - bmcpfs: CPFS for Lingjun.
   * 
   * This parameter is required.
   * 
   * @example
   * standard
   */
  fileSystemType?: string;
  /**
   * @remarks
   * The cluster ID (high-performance network zone). This parameter is required when FileSystemType is set to bmcpfs. You can call DescribeSpecifications to query the available values.
   * 
   * @example
   * B1
   */
  hpnZone?: string;
  /**
   * @remarks
   * The file transfer protocol type.
   * 
   * - If FileSystemType is set to standard, valid values are NFS and SMB.
   * - If FileSystemType is set to extreme, the valid value is NFS.
   * - If FileSystemType is set to cpfs or bmcpfs, the valid value is cpfs.
   * 
   * This parameter is required.
   * 
   * @example
   * NFS
   */
  protocolType?: string;
  /**
   * @remarks
   * The read cache capacity.
   * 
   * @example
   * 10240
   */
  readCacheCapacity?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * You can call DescribeRegions to query the most recent region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The storage type. The valid values vary based on the file system type:
   * - If FileSystemType is set to standard, valid values are Performance, Capacity, Premium, and AgenticFS.
   * - If FileSystemType is set to extreme, valid values are Standard and Advanced.
   * - If FileSystemType is set to cpfs, valid values are Standard, Advanced, Economic, and different baseline specifications.
   * - If FileSystemType is set to bmcpfs, valid values are storage specifications for CPFS for Lingjun.
   * 
   * You can call DescribeSpecifications to query the available storage types for the current configurations.
   * 
   * This parameter is required.
   * 
   * @example
   * Capacity
   */
  storageType?: string;
  /**
   * @remarks
   * The zone ID.
   * 
   * You can call DescribeZones to query the zone list. If this parameter is not specified, the price is queried based on the RegionId dimension.
   * 
   * @example
   * cn-hangzhou-a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      capacity: 'Capacity',
      dryRun: 'DryRun',
      enableLifecycleRules: 'EnableLifecycleRules',
      enableRecycleBin: 'EnableRecycleBin',
      encryptType: 'EncryptType',
      fileSystemType: 'FileSystemType',
      hpnZone: 'HpnZone',
      protocolType: 'ProtocolType',
      readCacheCapacity: 'ReadCacheCapacity',
      regionId: 'RegionId',
      storageType: 'StorageType',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capacity: 'number',
      dryRun: 'boolean',
      enableLifecycleRules: 'boolean',
      enableRecycleBin: 'boolean',
      encryptType: 'number',
      fileSystemType: 'string',
      hpnZone: 'string',
      protocolType: 'string',
      readCacheCapacity: 'number',
      regionId: 'string',
      storageType: 'string',
      zoneId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

