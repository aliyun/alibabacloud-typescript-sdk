// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSnapshotRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the snapshot. The description can be up to 128 characters in length.
   * 
   * @example
   * testDescription
   */
  description?: string;
  /**
   * @remarks
   * The ID of the cloud desktop.
   * 
   * This parameter is required.
   * 
   * @example
   * ecd-gx2x1dhsmucyy****"
   */
  desktopId?: string;
  /**
   * @remarks
   * The region ID. You can call the [DescribeRegions](https://help.aliyun.com/document_detail/196646.html) operation to query the list of regions supported by Elastic Desktop Service.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The number of days for which the snapshot is retained. Valid values: 1 to 180. If you do not specify this parameter, the original retention behavior applies.
   * 
   * @example
   * 7
   */
  retentionDays?: number;
  /**
   * @remarks
   * The display name of the snapshot. The name must be 2 to 127 characters in length and start with a letter or a Chinese character. It can contain digits, underscores (_), and hyphens (-). To prevent name conflicts with automatic snapshots, the name cannot start with `auto`.
   * 
   * This parameter is required.
   * 
   * @example
   * testSnapshotName
   */
  snapshotName?: string;
  /**
   * @remarks
   * The type of the disk for which you want to create a snapshot.
   * 
   * This parameter is required.
   * 
   * @example
   * system
   */
  sourceDiskType?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      desktopId: 'DesktopId',
      regionId: 'RegionId',
      retentionDays: 'RetentionDays',
      snapshotName: 'SnapshotName',
      sourceDiskType: 'SourceDiskType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      desktopId: 'string',
      regionId: 'string',
      retentionDays: 'number',
      snapshotName: 'string',
      sourceDiskType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

