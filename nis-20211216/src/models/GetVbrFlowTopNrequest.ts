// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVbrFlowTopNRequest extends $dara.Model {
  /**
   * @remarks
   * The IDs of the member accounts.
   */
  accountIds?: number[];
  /**
   * @remarks
   * The ID of the CEN connection.
   * 
   * @example
   * tr-attach-dnv870gmqzmb5u****
   */
  attachmentId?: string;
  /**
   * @remarks
   * The start time of the query. The value is a UNIX timestamp in milliseconds. You can query data within a maximum time span of 24 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 1638239092000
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
   * The cloud IP address.
   * 
   * @example
   * 112.74.XX.XX
   */
  cloudIp?: string;
  /**
   * @remarks
   * The cloud port number.
   * > You only need to configure this parameter when **GroupBy** is set to **CloudPort**.
   * 
   * @example
   * 443
   */
  cloudPort?: string;
  /**
   * @remarks
   * The traffic direction for the current region or IP address. Valid values:
   * - **in**: Traffic from the data center to Alibaba Cloud.
   * - **out**: Traffic from Alibaba Cloud to the data center.
   * 
   * This parameter is required.
   * 
   * @example
   * in
   */
  direction?: string;
  /**
   * @remarks
   * The end time of the query. The value is a UNIX timestamp in milliseconds. You can query data within a maximum time span of 24 hours.
   * 
   * This parameter is required.
   * 
   * @example
   * 1638239093000
   */
  endTime?: number;
  /**
   * @remarks
   * The dimension for ranking hybrid cloud traffic. This parameter is case-sensitive. Valid values:
   * - **1Tuple**: Queries the ranking by Cloud Enterprise Network (CEN), connection, Virtual Border Router (VBR), and IP address dimensions in hybrid cloud traffic.
   * - **2Tuple**: Queries the ranking by the source and destination IP address dimensions in hybrid cloud traffic.
   * - **5Tuple**: Queries the ranking by the source and destination IP addresses, source and destination ports, and protocol dimensions in hybrid cloud traffic.
   * - **CloudPort**: Queries the ranking by the cloud port dimension in hybrid cloud traffic.
   * - **OtherPort**: Queries the ranking by the data center port dimension in hybrid cloud traffic.
   * - **Protocol**: Queries the ranking by the protocol dimension in hybrid cloud traffic.
   * 
   * This parameter is required.
   * 
   * @example
   * 1Tuple
   */
  groupBy?: string;
  /**
   * @remarks
   * The metric used to sort the data. Default value: **Bytes**, which indicates that the data is sorted by traffic volume.
   * 
   * @example
   * Bytes
   */
  orderBy?: string;
  /**
   * @remarks
   * The data center IP address.
   * 
   * @example
   * 122.112.XX.XX
   */
  otherIp?: string;
  /**
   * @remarks
   * The data center port number.
   * > You only need to configure this parameter when **GroupBy** is set to **OtherPort**.
   * 
   * @example
   * 40002
   */
  otherPort?: string;
  /**
   * @remarks
   * The protocol number. Common protocol numbers include: 1 (ICMP), 4 (IP), 6 (TCP), 17 (UDP), and 41 (IPv6).
   * > All protocols are supported. You only need to configure this parameter when **GroupBy** is set to **5Tuple** or **Protocol**.
   * 
   * @example
   * 6
   */
  protocol?: string;
  /**
   * @remarks
   * The cloud region.
   * 
   * This parameter is required.
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  /**
   * @remarks
   * The sort order. Valid values:
   * - **desc**: Descending order.
   * - **asc**: Ascending order.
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
   * Specifies whether to use the multi-account management feature. Default value: **false**, which indicates that the feature is not used. 
   * > The multi-account management feature is disabled by default. To use this feature, contact your account manager to apply for permissions.
   * 
   * @example
   * false
   */
  useMultiAccount?: boolean;
  /**
   * @remarks
   * The VBR instance ID.
   * 
   * @example
   * vbr-k1atj46citwuek42j****
   */
  virtualBorderRouterId?: string;
  static names(): { [key: string]: string } {
    return {
      accountIds: 'AccountIds',
      attachmentId: 'AttachmentId',
      beginTime: 'BeginTime',
      cenId: 'CenId',
      cloudIp: 'CloudIp',
      cloudPort: 'CloudPort',
      direction: 'Direction',
      endTime: 'EndTime',
      groupBy: 'GroupBy',
      orderBy: 'OrderBy',
      otherIp: 'OtherIp',
      otherPort: 'OtherPort',
      protocol: 'Protocol',
      regionId: 'RegionId',
      sort: 'Sort',
      topN: 'TopN',
      useMultiAccount: 'UseMultiAccount',
      virtualBorderRouterId: 'VirtualBorderRouterId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accountIds: { 'type': 'array', 'itemType': 'number' },
      attachmentId: 'string',
      beginTime: 'number',
      cenId: 'string',
      cloudIp: 'string',
      cloudPort: 'string',
      direction: 'string',
      endTime: 'number',
      groupBy: 'string',
      orderBy: 'string',
      otherIp: 'string',
      otherPort: 'string',
      protocol: 'string',
      regionId: 'string',
      sort: 'string',
      topN: 'number',
      useMultiAccount: 'boolean',
      virtualBorderRouterId: 'string',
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

