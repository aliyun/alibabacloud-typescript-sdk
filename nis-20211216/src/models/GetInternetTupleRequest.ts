// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetInternetTupleRequest extends $dara.Model {
  /**
   * @remarks
   * The list of IDs of the member accounts.
   */
  accountIds?: number[];
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1684373600099
   */
  beginTime?: number;
  /**
   * @remarks
   * The IP address on the Alibaba Cloud side.
   * 
   * @example
   * 112.74.XX.XX
   */
  cloudIp?: string;
  /**
   * @remarks
   * The list of cloud IP addresses for batch filtering.
   */
  cloudIpList?: string[];
  /**
   * @remarks
   * The ISP on the Alibaba Cloud side.
   * > Typically, the value is Alibaba or Alibaba Cloud.
   * 
   * @example
   * Alibaba
   */
  cloudIsp?: string;
  /**
   * @remarks
   * The port on the Alibaba Cloud side. 
   * > This parameter is required only when **TupleType** is set to **5**.
   * 
   * @example
   * 443
   */
  cloudPort?: string;
  /**
   * @remarks
   * The traffic direction to query. Valid values:
   * 
   * - **in**: inbound traffic to Alibaba Cloud.
   * - **out**: outbound traffic from Alibaba Cloud.
   * 
   * This parameter is required.
   * 
   * @example
   * in
   */
  direction?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1684373700099
   */
  endTime?: number;
  /**
   * @remarks
   * The instance ID on the Alibaba Cloud side.
   * 
   * @example
   * eip-sample*
   */
  instanceId?: string;
  /**
   * @remarks
   * The list of instance IDs for batch filtering.
   */
  instanceList?: string[];
  /**
   * @remarks
   * The metric by which to sort the data. Default value: **ByteCount**, which indicates sorting by traffic volume.
   * 
   * @example
   * ByteCount
   */
  orderBy?: string;
  /**
   * @remarks
   * The city of the peer.
   * > This parameter is required only when **TupleType** is set to **2** or **5**.
   * 
   * @example
   * Hangzhou
   */
  otherCity?: string;
  /**
   * @remarks
   * The country of the peer.
   * > This parameter is required only when **TupleType** is set to **2** or **5**.
   * 
   * @example
   * China
   */
  otherCountry?: string;
  /**
   * @remarks
   * The IP address of the peer.
   *  > This parameter is required only when **TupleType** is set to **2** or **5**.
   * 
   * @example
   * 122.112.XX.XX
   */
  otherIp?: string;
  /**
   * @remarks
   * The ISP of the peer. 
   * > Specify this parameter when you want to view ISP information.
   * 
   * @example
   * China Mobile
   */
  otherIsp?: string;
  /**
   * @remarks
   * The port of the peer.
   *  > This parameter is required only when **TupleType** is set to **5**.
   * 
   * @example
   * 40002
   */
  otherPort?: string;
  /**
   * @remarks
   * The protocol number. All protocols are supported. 
   * > This parameter is required only when **TupleType** is set to **5**.
   * 
   * @example
   * 6
   */
  protocol?: string;
  /**
   * @remarks
   * The region ID of the public network traffic to query.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The sort order of the traffic data. Valid values: 
   * - **desc**: descending order. 
   * - **asc**: ascending order.
   * 
   * @example
   * desc
   */
  sort?: string;
  /**
   * @remarks
   * The number of top-ranked entries to display. Default value: **10**, which indicates that the top 10 entries are displayed. Maximum value: **100**.
   * 
   * @example
   * 10
   */
  topN?: number;
  /**
   * @remarks
   * The tuple type to query. Valid values: 
   * - **1**: 1-tuple. 
   * - **2**: 2-tuple. 
   * - **5**: 5-tuple.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  tupleType?: number;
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
      beginTime: 'BeginTime',
      cloudIp: 'CloudIp',
      cloudIpList: 'CloudIpList',
      cloudIsp: 'CloudIsp',
      cloudPort: 'CloudPort',
      direction: 'Direction',
      endTime: 'EndTime',
      instanceId: 'InstanceId',
      instanceList: 'InstanceList',
      orderBy: 'OrderBy',
      otherCity: 'OtherCity',
      otherCountry: 'OtherCountry',
      otherIp: 'OtherIp',
      otherIsp: 'OtherIsp',
      otherPort: 'OtherPort',
      protocol: 'Protocol',
      regionId: 'RegionId',
      sort: 'Sort',
      topN: 'TopN',
      tupleType: 'TupleType',
      useMultiAccount: 'UseMultiAccount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: { 'type': 'array', 'itemType': 'number' },
      beginTime: 'number',
      cloudIp: 'string',
      cloudIpList: { 'type': 'array', 'itemType': 'string' },
      cloudIsp: 'string',
      cloudPort: 'string',
      direction: 'string',
      endTime: 'number',
      instanceId: 'string',
      instanceList: { 'type': 'array', 'itemType': 'string' },
      orderBy: 'string',
      otherCity: 'string',
      otherCountry: 'string',
      otherIp: 'string',
      otherIsp: 'string',
      otherPort: 'string',
      protocol: 'string',
      regionId: 'string',
      sort: 'string',
      topN: 'number',
      tupleType: 'number',
      useMultiAccount: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.accountIds)) {
      $dara.Model.validateArray(this.accountIds);
    }
    if(Array.isArray(this.cloudIpList)) {
      $dara.Model.validateArray(this.cloudIpList);
    }
    if(Array.isArray(this.instanceList)) {
      $dara.Model.validateArray(this.instanceList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

