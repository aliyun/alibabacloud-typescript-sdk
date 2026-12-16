// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRiskAttackSurfaceAssetsRequest extends $dara.Model {
  /**
   * @remarks
   * The advanced filter conditions. The value is a JSON string in the following format: {"combinator":"AND or OR","rules":[{"name":"Filter key","value":"Filter value"}]}. The rules array can be nested. Supported filter keys:
   * - **publicIpConnection**: Public IP address connection.
   * - **vendor**: Vendor code.
   * - **instanceName**: Instance name (fuzzy match).
   * - **instanceId**: Instance ID (fuzzy match).
   * - **AssetTypeKey**: Asset type key, in the format of vendor_@_assetType.
   * - **regionId**: Region ID.
   * - **Tags**: Risk tag names. Separate multiple tags with commas (,).
   * - **id**: Risky asset record ID.
   * - **vertexPkey**: Graph vertex primary key.
   * 
   * @example
   * {"combinator":"AND","rules":[{"name":"vendor","value":"0"}]}
   */
  criteria?: string;
  /**
   * @remarks
   * The page number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Reserved. The server in the current version does not use this parameter. Specifying this parameter does not take effect and is not used for filtering.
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
   * The value is case-insensitive. If OrderBy or Order is empty or invalid, the default sort order is used, which sorts assets by asset score in descending order and then by record ID in ascending order.
   * 
   * @example
   * DESC
   */
  order?: string;
  /**
   * @remarks
   * The field by which to sort. Only PathCnt (sort by the number of reachable attack paths) is supported. Other values fall back to the default sort order, which sorts assets by asset score in descending order and then by record ID in ascending order.
   * 
   * @example
   * PathCnt
   */
  orderBy?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during a paged query. Default value: **10**. Maximum value: 200.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * Reserved. The server in the current version does not use this parameter. Specifying this parameter does not take effect and is not used for filtering.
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

