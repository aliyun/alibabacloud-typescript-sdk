// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetTransitRouterFlowTopNRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the member accounts.
   */
  accountIds?: number[];
  /**
   * @remarks
   * The ID of the CEN bandwidth plan.
   * 
   * @example
   * cenbwp-ia8kw1zjv4hyal****
   */
  bandwithPackageId?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in milliseconds. The maximum time span for a single query is 24 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 1684373600099
   */
  beginTime?: number;
  /**
   * @remarks
   * The CEN instance ID.
   * 
   * @example
   * cen-ia8kw1zjv4hyal****
   */
  cenId?: string;
  /**
   * @remarks
   * The traffic direction relative to the current region or IP address. Valid values:
   * - **in**: inbound traffic.
   * - **out**: outbound traffic.
   * 
   * This parameter is required.
   * 
   * @example
   * in
   */
  direction?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in milliseconds. The maximum time span for a single query is 24 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 1638239093000
   */
  endTime?: number;
  /**
   * @remarks
   * The dimension by which to rank cross-region traffic. The value is case-sensitive. Valid values:
   * - **1Tuple**: ranks cross-region traffic by current region, Cloud Enterprise Network (CEN), and IP address.
   * - **2Tuple**: ranks cross-region traffic by source and destination regions, and source and destination IP addresses.
   * - **5Tuple**: ranks cross-region traffic by source and destination IP addresses, source and destination ports, and protocol.
   * - **Cen**: ranks cross-region traffic by CEN instance.
   * - **RegionPair**: ranks cross-region traffic by source and destination regions.
   * - **Port**: ranks cross-region traffic by port.
   * - **Protocol**: ranks cross-region traffic by protocol.
   * 
   * This parameter is required.
   * 
   * @example
   * 1Tuple
   */
  groupBy?: string;
  /**
   * @remarks
   * The metric by which to sort data. Default value: Bytes, which indicates sorting by traffic volume.
   * 
   * @example
   * Bytes
   */
  orderBy?: string;
  /**
   * @remarks
   * The peer IP address.
   * 
   * @example
   * 122.112.XX.XX
   */
  otherIp?: string;
  /**
   * @remarks
   * The peer port.
   * 
   * @example
   * 10869
   */
  otherPort?: string;
  /**
   * @remarks
   * The peer region.
   * 
   * @example
   * ap-southeast-1
   */
  otherRegion?: string;
  /**
   * @remarks
   * The protocol number. All protocols are supported. You only need to configure this parameter when **GroupBy** is set to **5Tuple** or **Protocol**.
   * 
   * @example
   * 6
   */
  protocol?: string;
  /**
   * @remarks
   * The sorting order for traffic data. Valid values:
   * - **desc**: descending order.
   * - **asc**: ascending order.
   * 
   * @example
   * desc
   */
  sort?: string;
  /**
   * @remarks
   * The local IP address.
   * 
   * @example
   * 1.8.XX.XX
   */
  thisIp?: string;
  /**
   * @remarks
   * The local port.
   * 
   * @example
   * 80
   */
  thisPort?: string;
  /**
   * @remarks
   * The current region, which is the region where **ThisIp** is located.
   * 
   * @example
   * cn-shanghai
   */
  thisRegion?: string;
  /**
   * @remarks
   * The maximum number of entries to return. Default value: **10**. Maximum value: **100**.
   * 
   * @example
   * 20
   */
  topN?: number;
  /**
   * @remarks
   * Specifies whether to use the multi-account management feature. Default value: **false**, which indicates that the feature is not used. 
   * > The multi-account management feature is disabled by default. To use this feature, contact your account manager to apply for permissions.
   * 
   * @example
   * false
   */
  useMultiAccount?: boolean;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
      bandwithPackageId: 'BandwithPackageId',
      beginTime: 'BeginTime',
      cenId: 'CenId',
      direction: 'Direction',
      endTime: 'EndTime',
      groupBy: 'GroupBy',
      orderBy: 'OrderBy',
      otherIp: 'OtherIp',
      otherPort: 'OtherPort',
      otherRegion: 'OtherRegion',
      protocol: 'Protocol',
      sort: 'Sort',
      thisIp: 'ThisIp',
      thisPort: 'ThisPort',
      thisRegion: 'ThisRegion',
      topN: 'TopN',
      useMultiAccount: 'UseMultiAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: { 'type': 'array', 'itemType': 'number' },
      bandwithPackageId: 'string',
      beginTime: 'number',
      cenId: 'string',
      direction: 'string',
      endTime: 'number',
      groupBy: 'string',
      orderBy: 'string',
      otherIp: 'string',
      otherPort: 'string',
      otherRegion: 'string',
      protocol: 'string',
      sort: 'string',
      thisIp: 'string',
      thisPort: 'string',
      thisRegion: 'string',
      topN: 'number',
      useMultiAccount: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.accountIds)) {
      $dara.Model.validateArray(this.accountIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

