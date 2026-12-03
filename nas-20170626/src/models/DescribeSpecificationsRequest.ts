// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSpecificationsRequest extends $dara.Model {
  /**
   * @remarks
   * The file system type.
   * 
   * Valid values:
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
   * The protocol type. If you do not specify this parameter, all optional protocol types under the current FileSystemType and ZoneId are returned.
   * 
   * @example
   * NFS
   */
  protocolType?: string;
  /**
   * @remarks
   * The region ID. You can call the DescribeRegions operation to query the region list.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The storage type. If you do not specify this parameter, all optional storage types under the current FileSystemType and ZoneId are returned.
   * 
   * @example
   * bm_advance_400
   */
  storageType?: string;
  /**
   * @remarks
   * The zone ID. You can call the DescribeZones operation to query the zone list. If you do not specify this parameter, the resource information of all zones in the current RegionId and FileSystemType is returned.
   * 
   * @example
   * cn-hangzhou-a
   */
  zoneId?: string;
  static names(): { [key: string]: string } {
    return {
      fileSystemType: 'FileSystemType',
      protocolType: 'ProtocolType',
      regionId: 'RegionId',
      storageType: 'StorageType',
      zoneId: 'ZoneId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileSystemType: 'string',
      protocolType: 'string',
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

