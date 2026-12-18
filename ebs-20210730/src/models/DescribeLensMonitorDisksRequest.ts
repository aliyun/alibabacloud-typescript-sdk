// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLensMonitorDisksRequest extends $dara.Model {
  /**
   * @remarks
   * The cloud disk category. Valid values:
   * 
   * - cloud: Basic cloud disk.
   * - cloud_efficiency: Ultra disk.
   * - cloud_ssd: Standard SSD.
   * - cloud_essd: ESSD.
   * - cloud_auto: ESSD AutoPL.
   * - cloud_essd_entry: ESSD Entry.
   * 
   * @example
   * cloud_auto
   */
  diskCategory?: string;
  /**
   * @remarks
   * The regular expression used to fuzzy match and filter cloud disk IDs.
   * 
   * @example
   * d-cd40hxfu0v*
   */
  diskIdPattern?: string;
  /**
   * @remarks
   * The IDs of the cloud disks.
   * 
   * @example
   * ["d-cd40hxfu0v*****"]
   */
  diskIds?: string[];
  /**
   * @remarks
   * The ECS instance ID.
   * 
   * @example
   * i-2zedroc0yv8z19ubnyos
   */
  ecsInstanceId?: string;
  /**
   * @remarks
   * The list of cloud disk event tags, which are used to filter cloud disks that have experienced these event types within the last 24 hours. Valid values:
   * - NoSnapshot: Data protection.
   * - BurstIOTriggered: I/O burst.
   * - CostOptimizationNeeded: Cost optimization.
   * - DiskSpecNotMatchedWithInstance: Mismatch between instance and cloud disk specifications.
   * - DiskIONo4kAligned: Non-4K aligned I/O.
   * - DiskIOHang: I/O hang.
   * - InstanceIOPSExceedInstanceMaxLimit: Instance IOPS reached the upper limit.
   * - InstanceBPSExceedInstanceMaxLimit: Instance BPS reached the upper limit.
   * - DiskIOPSExceedInstanceMaxLimit: Cloud disk IOPS reached the instance upper limit.
   * - DiskBPSExceedInstanceMaxLimit: Cloud disk BPS reached the instance upper limit.
   * - DiskIOPSExceedDiskMaxLimit: Cloud disk IOPS reached the cloud disk upper limit.
   * - DiskBPSExceedDiskMaxLimit: Cloud disk BPS reached the cloud disk upper limit.
   */
  lensTags?: string[];
  /**
   * @remarks
   * The maximum number of entries per page for a paged query. Maximum value: 100.
   * Default value:
   * 
   * - 10.
   * 
   * - 100 if the specified value is greater than 100.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The pagination token. Set the value to the NextToken value returned from the previous API call.
   * 
   * @example
   * caeba0bbb2be03f84eb48b699f0a****
   */
  nextToken?: string;
  /**
   * @remarks
   * The region ID. You can call the DescribeRegions operation to query the list of regions supported by EBS Lens.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      diskCategory: 'DiskCategory',
      diskIdPattern: 'DiskIdPattern',
      diskIds: 'DiskIds',
      ecsInstanceId: 'EcsInstanceId',
      lensTags: 'LensTags',
      maxResults: 'MaxResults',
      nextToken: 'NextToken',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskCategory: 'string',
      diskIdPattern: 'string',
      diskIds: { 'type': 'array', 'itemType': 'string' },
      ecsInstanceId: 'string',
      lensTags: { 'type': 'array', 'itemType': 'string' },
      maxResults: 'number',
      nextToken: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.diskIds)) {
      $dara.Model.validateArray(this.diskIds);
    }
    if(Array.isArray(this.lensTags)) {
      $dara.Model.validateArray(this.lensTags);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

