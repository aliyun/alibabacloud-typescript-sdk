// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeBinlogFilesRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the binary logs. This parameter is not supported.
   * 
   * @example
   * null
   */
  binlogId?: string;
  /**
   * @remarks
   * The instance ID. If this parameter is set to the ID of a sharded cluster instance, you must also specify the **nodeid** parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * dds-wz9ca592fc637a54
   */
  DBInstanceId?: string;
  /**
   * @remarks
   * The region where the geo-redundancy backup resides.
   * 
   * > This parameter is required when you query geo-redundancy backups.
   * 
   * @example
   * cn-beijing
   */
  destRegion?: string;
  /**
   * @remarks
   * The end time of the query. The end time must be later than the start time. Specify the time in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss.xxx</i>Z format. The time must be in UTC.
   * 
   * This parameter is required.
   * 
   * @example
   * 2023-04-17T05:50:28.914Z
   */
  endTime?: string;
  /**
   * @remarks
   * Instance ID of the mongos or shard node in a sharded cluster instance.
   * 
   * > This parameter is valid only when the **DBInstanceId** parameter is set to instance ID of a sharded cluster instance.
   * 
   * @example
   * d-uf696817a1b5d9f4
   */
  nodeId?: string;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number.
   * 
   * @example
   * 1
   */
  pageNumber?: number;
  /**
   * @remarks
   * The number of entries to return on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-zhangjiakou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-xxxx
   */
  resourceGroupId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The region where the source instance for geo-redundancy backup resides.
   * > 
   * > - This parameter is required when you query geo-redundancy backups.
   * 
   * @example
   * ap-southeast-1
   */
  srcRegion?: string;
  /**
   * @remarks
   * The start time of the query. Specify the time in the <i>yyyy-MM-dd</i>T<i>HH:mm:ss.xxx</i>Z format. The time must be in UTC.
   * 
   * This parameter is required.
   * 
   * @example
   * 2021-03-23T06:24:21.425Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      binlogId: 'BinlogId',
      DBInstanceId: 'DBInstanceId',
      destRegion: 'DestRegion',
      endTime: 'EndTime',
      nodeId: 'NodeId',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      srcRegion: 'SrcRegion',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      binlogId: 'string',
      DBInstanceId: 'string',
      destRegion: 'string',
      endTime: 'string',
      nodeId: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      resourceGroupId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      srcRegion: 'string',
      startTime: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

