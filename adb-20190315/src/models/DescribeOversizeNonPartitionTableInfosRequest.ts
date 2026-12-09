// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeOversizeNonPartitionTableInfosRequest extends $dara.Model {
  /**
   * @remarks
   * The cluster ID.
   * 
   * This parameter is required.
   * 
   * @example
   * am-8vb46cpn2aaxxxxxx
   */
  DBClusterId?: string;
  /**
   * @remarks
   * The end time of the query. The time is in UTC. Format: <i>yyyy-MM-ddTHH:mm:ssZ</i>.
   * 
   * @example
   * 2021-05-03T15:01:00Z
   */
  endTime?: string;
  /**
   * @remarks
   * The language of the file title for downloaded files and specific error messages. Valid values:
   * - **zh**: Simplified Chinese.
   * - **en**: English.
   * - **ja**: Japanese.
   * - **zh-tw**: Traditional Chinese.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * Sorts the query results by a specified field. The value is a JSON string. Example: `[{"Field":"SchemaName","Type":"Desc"}]`. Parameters:
   * - `Field`: the field by which to sort the query results. Valid values:
   *     - `SchemaName`: the name of the database to which the table belongs.
   *     - `RowCount`: the number of rows in the table.
   *     - `IndexSize`: the amount of normal index data.
   *     - `PrimaryKeySize`: the amount of primary key index data.
   *     - `DataSize`: the amount of table record data.
   *     - `LocalDataSize`: the amount of hot data.
   *     - `RemoteDataSize`: the amount of cold data.
   *     - `SpaceRatio`: the storage space usage ratio.
   * - `Type`: the sort order. Valid values:
   *     - `Asc`: ascending order.
   *     - `Desc`: descending order.
   * 
   * > If this parameter is not specified, the results are sorted in descending order of the total data size of the target tables by default.
   * 
   * @example
   * [{\"Field\":\"SchemaName\",\"Type\":\"Asc\"}]
   */
  order?: string;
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
   * The number of entries per page.
   * 
   * @example
   * 30
   */
  pageSize?: number;
  /**
   * @remarks
   * The region ID.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The start time of the query. The time is in UTC. Format: yyyy-MM-ddTHH:mm:ssZ.
   * 
   * @example
   * 2022-09-06T03:06:00Z
   */
  startTime?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      endTime: 'EndTime',
      lang: 'Lang',
      order: 'Order',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      endTime: 'string',
      lang: 'string',
      order: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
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

