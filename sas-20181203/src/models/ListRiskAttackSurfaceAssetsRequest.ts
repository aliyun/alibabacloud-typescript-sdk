// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRiskAttackSurfaceAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * The advanced filter conditions in JSON string format. The structure is {"combinator":"AND or OR","rules":[{"name":"filter key","value":"filter value"}]}. Rules can be nested. Supported filter keys:
   * - **publicIpConnection**: The public IP address connection.
   * - **vendor**: The vendor code.
   * - **instanceName**: The instance name. Fuzzy match is supported.
   * - **instanceId**: The instance ID. Fuzzy match is supported.
   * - **AssetTypeKey**: The asset type key in the format of vendor_@_assetType.
   * - **regionId**: The region ID.
   * - **Tags**: The risk tag names. Separate multiple tags with commas (,).
   * - **id**: The ID of the risky asset record.
   * - **vertexPkey**: The primary key of the graph vertex.
   * 
   * @example
   * {"combinator":"AND","rules":[{"name":"vendor","value":"0"}]}
   */
  criteria?: string;
  /**
   * @remarks
   * The number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The reserved parameter. The server does not use this parameter in the current version. Specifying this parameter does not take effect or affect the filtering results.
   * 
   * @example
   * 0
   */
  endTime?: number;
  /**
   * @remarks
   * The sort order. This parameter is used together with OrderBy. Valid values:
   * - **ASC**: Ascending order.
   * - **DESC**: Descending order.
   * Values are case-insensitive. If OrderBy or Order is empty or invalid, the default sort order applies. The default sort order sorts results by asset score in descending order and then by record ID in ascending order.
   * 
   * @example
   * DESC
   */
  order?: string;
  /**
   * @remarks
   * The sort field. Only **PathCnt** is supported. This value sorts results by the number of reachable attack paths. Other values fall back to the default sort order, which sorts results by asset score in descending order and then by record ID in ascending order.
   * 
   * @example
   * PathCnt
   */
  orderBy?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query. Default value: **10**. Maximum value: 200.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The reserved parameter. The server does not use this parameter in the current version. Specifying this parameter does not take effect or affect the filtering results.
   * 
   * @example
   * 0
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      criteria: 'Criteria',
      currentPage: 'CurrentPage',
      endTime: 'EndTime',
      order: 'Order',
      orderBy: 'OrderBy',
      pageSize: 'PageSize',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      criteria: 'string',
      currentPage: 'number',
      endTime: 'number',
      order: 'string',
      orderBy: 'string',
      pageSize: 'number',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

