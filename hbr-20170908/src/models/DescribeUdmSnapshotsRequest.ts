// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUdmSnapshotsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cloud disk.
   * 
   * @example
   * d-bp1560750pclffpzxy70
   */
  diskId?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1643092168
   */
  endTime?: number;
  /**
   * @remarks
   * The ECS instance ID.
   * 
   * @example
   * i-bp18x2k7sw925ir7ofh8
   */
  instanceId?: string;
  /**
   * @remarks
   * The ID of the backup job.
   * 
   * @example
   * job-*********************
   */
  jobId?: string;
  /**
   * @remarks
   * The list of snapshot IDs. This parameter takes effect as a list of strings. Pass it in JSON array format, such as ["s-xxx1","s-xxx2"]. Passing it in object format returns a BadRequest error. Use JobId or InstanceId to filter and query snapshots.
   * 
   * @example
   * ["s-0xi5wj5*****v3j3bh2gj5","s-0xi5wj5*****v3j3bh2gj6"]
   * 
   * @deprecated
   */
  snapshotIds?: { [key: string]: any };
  /**
   * @remarks
   * The data source type. Valid values:
   * 
   * - **UDM_ECS**: Instance backup.
   * - **UDM_ECS_DISK**: Cloud disk subtask for instance backup.
   * - **UDM_DISK**: Cloud disk backup.
   * 
   * This parameter is required.
   * 
   * @example
   * UDM_ECS
   */
  sourceType?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1642057551
   */
  startTime?: number;
  /**
   * @remarks
   * The region ID of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  udmRegionId?: string;
  static names(): { [key: string]: string } {
    return {
      diskId: 'DiskId',
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      jobId: 'JobId',
      snapshotIds: 'SnapshotIds',
      sourceType: 'SourceType',
      startTime: 'StartTime',
      udmRegionId: 'UdmRegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      diskId: 'string',
      endTime: 'number',
      instanceId: 'string',
      jobId: 'string',
      snapshotIds: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      sourceType: 'string',
      startTime: 'number',
      udmRegionId: 'string',
    };
  }

  validate() {
    if(this.snapshotIds) {
      $dara.Model.validateMap(this.snapshotIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

