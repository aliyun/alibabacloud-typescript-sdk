// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSyncJobListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Data Warehouse Edition cluster.
   * > You can call the [DescribeDBClusters](https://help.aliyun.com/document_detail/129857.html) operation to query the IDs of all Data Warehouse Edition clusters in the specified region.
   * 
   * This parameter is required.
   * 
   * @example
   * am-8vb39udfi356l9psq
   */
  DBClusterId?: string;
  /**
   * @remarks
   * Specifies whether to retrieve the details of the source instance.
   * 
   * @example
   * true
   */
  getSourceDetail?: boolean;
  ownerAccount?: string;
  ownerId?: number;
  /**
   * @remarks
   * The page number. Valid values: an integer greater than 0 and less than or equal to the maximum value of the Integer data type. Default value: 1.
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
   * > You can call the [DescribeRegions](https://help.aliyun.com/document_detail/143074.html) operation to query information about supported regions and zones, including region IDs.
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
   * The description of the source instance.
   * 
   * @example
   * test
   */
  sourceDBClusterDescription?: string;
  /**
   * @remarks
   * The source instance ID.
   * 
   * @example
   * pc-t4n766v2llx852n81
   */
  sourceDBClusterId?: string;
  /**
   * @remarks
   * The type of the source database.
   * 
   * @example
   * sls
   */
  sourceDBType?: string;
  static names(): { [key: string]: string } {
    return {
      DBClusterId: 'DBClusterId',
      getSourceDetail: 'GetSourceDetail',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      pageNumber: 'PageNumber',
      pageSize: 'PageSize',
      regionId: 'RegionId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      sourceDBClusterDescription: 'SourceDBClusterDescription',
      sourceDBClusterId: 'SourceDBClusterId',
      sourceDBType: 'SourceDBType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      DBClusterId: 'string',
      getSourceDetail: 'boolean',
      ownerAccount: 'string',
      ownerId: 'number',
      pageNumber: 'number',
      pageSize: 'number',
      regionId: 'string',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      sourceDBClusterDescription: 'string',
      sourceDBClusterId: 'string',
      sourceDBType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

