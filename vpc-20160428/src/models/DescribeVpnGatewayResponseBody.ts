// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeVpnGatewayResponseBodyEniInstanceIds extends $dara.Model {
  eniInstanceId?: string[];
  static names(): { [key: string]: string } {
    return {
      eniInstanceId: 'EniInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eniInstanceId: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.eniInstanceId)) {
      $dara.Model.validateArray(this.eniInstanceId);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpnGatewayResponseBodyReservationData extends $dara.Model {
  /**
   * @remarks
   * If the order type is **TEMP_UPGRADE** (temporary upgrade), this parameter indicates the time when the temporary upgrade is rolled back.
   * 
   * If the order type is **RENEWCHANGE** (renewal with specification change) or **RENEW** (renewal), this parameter indicates the time when the renewal or renewal with specification change takes effect.
   * 
   * The time follows the ISO 8601 standard in the yyyy-MM-ddTHH:mm:ssZ format. The time is displayed in UTC.
   * 
   * @example
   * 2020-07-20T16:00:00Z
   */
  reservationEndTime?: string;
  /**
   * @remarks
   * The enabling status of the IPsec-VPN feature for the order that has not taken effect. Valid values:
   * 
   * - **enable**: enabled.
   * 
   * - **disable**: disabled.
   * 
   * @example
   * enable
   */
  reservationIpsec?: string;
  /**
   * @remarks
   * The maximum number of concurrent SSL-VPN connections for the order that has not taken effect.
   * 
   * @example
   * 5
   */
  reservationMaxConnections?: number;
  /**
   * @remarks
   * The type of the order that has not taken effect. Valid values:
   * 
   * - **RENEWCHANGE**: renewal with specification change.
   * 
   * - **TEMP_UPGRADE**: temporary upgrade.
   * 
   * - **RENEW**: renewal.
   * 
   * @example
   * TEMP_UPGRADE
   */
  reservationOrderType?: string;
  /**
   * @remarks
   * The bandwidth specification of the order that has not taken effect. Unit: Mbit/s.
   * 
   * @example
   * 5
   */
  reservationSpec?: string;
  /**
   * @remarks
   * The enabling status of the SSL-VPN feature for the order that has not taken effect. Valid values:
   * 
   * - **enable**: enabled.
   * 
   * - **disable**: disabled.
   * 
   * @example
   * enable
   */
  reservationSsl?: string;
  /**
   * @remarks
   * The status of the order that has not taken effect. Valid values:
   * 
   * - **1**: The renewal or renewal with specification change order has not taken effect.
   * 
   * - **2**: The temporary upgrade order has taken effect. After the restoration time is reached, the system restores the specifications of the VPN gateway to the specifications before the temporary upgrade. In this case, **ReservationIpsec**, **ReservationMaxConnections**, **ReservationSpec**, and **ReservationSsl** indicate the specifications of the VPN gateway before the temporary upgrade.
   * 
   * @example
   * 1
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      reservationEndTime: 'ReservationEndTime',
      reservationIpsec: 'ReservationIpsec',
      reservationMaxConnections: 'ReservationMaxConnections',
      reservationOrderType: 'ReservationOrderType',
      reservationSpec: 'ReservationSpec',
      reservationSsl: 'ReservationSsl',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      reservationEndTime: 'string',
      reservationIpsec: 'string',
      reservationMaxConnections: 'number',
      reservationOrderType: 'string',
      reservationSpec: 'string',
      reservationSsl: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpnGatewayResponseBodyTagsTag extends $dara.Model {
  key?: string;
  value?: string;
  static names(): { [key: string]: string } {
    return {
      key: 'Key',
      value: 'Value',
    };
  }

  static types(): { [key: string]: any } {
    return {
      key: 'string',
      value: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpnGatewayResponseBodyTags extends $dara.Model {
  tag?: DescribeVpnGatewayResponseBodyTagsTag[];
  static names(): { [key: string]: string } {
    return {
      tag: 'Tag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      tag: { 'type': 'array', 'itemType': DescribeVpnGatewayResponseBodyTagsTag },
    };
  }

  validate() {
    if(Array.isArray(this.tag)) {
      $dara.Model.validateArray(this.tag);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeVpnGatewayResponseBody extends $dara.Model {
  /**
   * @remarks
   * Specifies whether the automatic propagation feature for routing is enabled for the VPN gateway. Valid values:
   * 
   * - **true**: enabled.
   * 
   * - **false**: disabled.
   * 
   * @example
   * true
   */
  autoPropagate?: boolean;
  /**
   * @remarks
   * The payment status of the VPN gateway. Valid values:
   * 
   * - **Normal**: normal.
   * 
   * - **FinancialLocked**: locked due to overdue payment.
   * 
   * @example
   * Normal
   */
  businessStatus?: string;
  /**
   * @remarks
   * The billing method. Valid values:
   * 
   * <props="intl">**POSTPAY**: pay-as-you-go billing method.
   * 
   * <props="partner">**POSTPAY**: pay-as-you-go billing method.
   * 
   * <props="china">**Prepay**: subscription.
   * 
   * @example
   * Example value for the China site: Prepay. Example value for the international site: POSTPAY
   */
  chargeType?: string;
  /**
   * @remarks
   * The timestamp of when the VPN gateway was created. Unit: milliseconds.
   * 
   * The timestamp follows the UNIX time format, which indicates the number of milliseconds that have elapsed since January 1, 1970, 00:00:00 UTC.
   * 
   * @example
   * 1495382400000
   */
  createTime?: number;
  /**
   * @remarks
   * The description of the VPN gateway.
   * 
   * @example
   * vpngatewaydescription
   */
  description?: string;
  /**
   * @remarks
   * The second IP address assigned by the system to the VPN gateway for creating IPsec-VPN connections.
   * 
   * This parameter is returned only for VPN gateways that support dual-tunnel IPsec-VPN connections.
   * 
   * @example
   * 47.91.XX.XX
   */
  disasterRecoveryInternetIp?: string;
  /**
   * @remarks
   * The ID of the second vSwitch associated with the VPN gateway.
   * 
   * This parameter is returned only for VPN gateways that support dual-tunnel IPsec-VPN connections.
   * 
   * @example
   * vsw-p0w95ql6tmr2ludkt****
   */
  disasterRecoveryVSwitchId?: string;
  /**
   * @remarks
   * The enabling status of the BGP feature for the VPN gateway. Valid values:
   * 
   * - **true**: enabled.
   * 
   * - **false**: disabled.
   * 
   * @example
   * true
   */
  enableBgp?: boolean;
  /**
   * @remarks
   * The timestamp of when the VPN gateway expires. Unit: milliseconds.
   * 
   * The timestamp follows the UNIX time format, which indicates the number of milliseconds that have elapsed since January 1, 1970, 00:00:00 UTC.
   * 
   * @example
   * 1544666102000
   */
  endTime?: number;
  eniInstanceIds?: DescribeVpnGatewayResponseBodyEniInstanceIds;
  /**
   * @remarks
   * The type of the VPN gateway. Valid values:
   * - **Traditional**: traditional VPN gateway, which supports both IPsec and SSL features.
   * - **Enhanced.SiteToSite**: enhanced site-to-cloud VPN gateway, which supports only the IPsec feature.
   * 
   * @example
   * Enhanced.SiteToSite
   */
  gatewayType?: string;
  /**
   * @remarks
   * - If the VPN gateway supports single-tunnel IPsec-VPN connections, this parameter indicates the IP address of the VPN gateway, which can be used to create IPsec-VPN or SSL-VPN connections.
   * 
   * - If the VPN gateway supports dual-tunnel IPsec-VPN connections, this parameter indicates the first IP address used to create IPsec-VPN connections. It cannot be used to create SSL-VPN connections.
   * 
   *     If the VPN gateway supports dual-tunnel IPsec-VPN connections, the system assigns two IPsec addresses to the VPN gateway for creating dual-tunnel IPsec-VPN connections.
   * 
   * @example
   * 47.22.XX.XX
   */
  internetIp?: string;
  /**
   * @remarks
   * Specifies whether the IPsec-VPN feature is enabled. Valid values:
   * 
   * - **enable**: enabled.
   * 
   * - **disable**: disabled.
   * 
   * @example
   * enable
   */
  ipsecVpn?: string;
  /**
   * @remarks
   * The name of the VPN gateway.
   * 
   * @example
   * vpngatewayname
   */
  name?: string;
  /**
   * @remarks
   * The network type of the VPN gateway. Valid values:
   * 
   * - **public**: Internet-public VPN gateway.
   * - **private**: internal-public VPN gateway.
   * 
   * @example
   * public
   */
  networkType?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 27E4E088-8DE0-4672-BF5C-0A412389DB9E
   */
  requestId?: string;
  /**
   * @remarks
   * The data of orders that have not taken effect.
   * 
   * >This parameter is returned only when **IncludeReservationData** is set to **true**.
   */
  reservationData?: DescribeVpnGatewayResponseBodyReservationData;
  /**
   * @remarks
   * The ID of the resource group to which the VPN gateway belongs.
   * 
   * You can call the [ListResourceGroups](https://help.aliyun.com/document_detail/158855.html) operation to query resource group information.
   * 
   * @example
   * rg-acfmzs372yg****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The bandwidth specification of the VPN gateway. Unit: Mbit/s.
   * 
   * @example
   * 5
   */
  spec?: string;
  /**
   * @remarks
   * The maximum number of concurrent SSL-VPN connections.
   * 
   * @example
   * 5
   */
  sslMaxConnections?: number;
  /**
   * @remarks
   * The enabling status of the SSL-VPN feature. Valid values:
   * 
   * - **enable**: enabled.
   * 
   * - **disable**: disabled.
   * 
   * @example
   * enable
   */
  sslVpn?: string;
  /**
   * @remarks
   * The IP address of the SSL-VPN connection.
   * 
   * This parameter is returned only when the SSL-VPN feature is enabled for a VPN gateway instance of the public network type that supports creating dual-tunnel pattern IPsec-VPN connections.
   * 
   * @example
   * 47.74.XX.XX
   */
  sslVpnInternetIp?: string;
  /**
   * @remarks
   * The status of the VPN gateway. Valid values:
   * 
   * - **init**: initializing.
   * 
   * - **provisioning**: preparing.
   * 
   * - **active**: running.
   * 
   * - **updating**: updating.
   * 
   * - **deleting**: deleting.
   * 
   * @example
   * init
   */
  status?: string;
  /**
   * @remarks
   * The system-generated labels of the VPN gateway.
   * 
   * - **VpnEnableBgp**: specifies whether the VPN gateway supports the BGP feature.
   *     - **true**: supported.
   *     - **false**: not supported.
   * - **VisuallySsl**: specifies whether the VPN gateway supports viewing the connection information of SSL clients.
   *     - **true**: supported.
   *     - **false**: not supported.
   * - **PbrPriority**: specifies whether the VPN gateway supports configuring policy priority for policy-based routing.
   *     - **true**: supported.
   *     - **false**: not supported.
   * - **VpnNewImage**: specifies whether the VPN gateway is a new-type VPN gateway.
   *     - **true**: yes.
   *     - **false**: no.
   * - **description**: the description of the VPN gateway, for internal system use only.
   * - **VpnVersion**: the version number of the VPN gateway.
   * - **IDaaSNewVersion**: specifies whether the VPN gateway supports attaching an EIAM 2.0 instance.
   *     - **true**: supported.
   *     - **false**: not supported.
   * 
   * @example
   * {\"VpnEnableBgp\":\"true\",\"VisuallySsl\":\"true\",\"PbrPriority\":\"true\",\"VpnNewImage\":\"true\",\"description\":\"Forwarding 1.3.24\",\"VpnVersion\":\"v1.2.4\",\"IDaaSNewVersion\":\"true\"}
   */
  tag?: string;
  tags?: DescribeVpnGatewayResponseBodyTags;
  /**
   * @remarks
   * The ID of the vSwitch to which the VPN gateway belongs.
   * 
   * @example
   * vsw-bp1dmzugdikc6hdgx****
   */
  vSwitchId?: string;
  /**
   * @remarks
   * The ID of the VPC to which the VPN gateway belongs.
   * 
   * @example
   * vpc-bp19m2yx1m5q0avyq****
   */
  vpcId?: string;
  /**
   * @remarks
   * The instance ID of the VPN gateway.
   * 
   * @example
   * vpn-bp1r3v1xqkl0w519g****
   */
  vpnGatewayId?: string;
  /**
   * @remarks
   * <props="intl">The type of the VPN gateway. Valid value: **Normal**, which indicates a standard VPN gateway.
   * 
   * <props="china">
   * 
   * The type of the VPN gateway. Valid values:
   * 
   * - **Normal**: standard VPN gateway.
   * 
   * - **NationalStandard**: National Standard VPN gateway.
   * 
   * @example
   * Normal
   */
  vpnType?: string;
  static names(): { [key: string]: string } {
    return {
      autoPropagate: 'AutoPropagate',
      businessStatus: 'BusinessStatus',
      chargeType: 'ChargeType',
      createTime: 'CreateTime',
      description: 'Description',
      disasterRecoveryInternetIp: 'DisasterRecoveryInternetIp',
      disasterRecoveryVSwitchId: 'DisasterRecoveryVSwitchId',
      enableBgp: 'EnableBgp',
      endTime: 'EndTime',
      eniInstanceIds: 'EniInstanceIds',
      gatewayType: 'GatewayType',
      internetIp: 'InternetIp',
      ipsecVpn: 'IpsecVpn',
      name: 'Name',
      networkType: 'NetworkType',
      requestId: 'RequestId',
      reservationData: 'ReservationData',
      resourceGroupId: 'ResourceGroupId',
      spec: 'Spec',
      sslMaxConnections: 'SslMaxConnections',
      sslVpn: 'SslVpn',
      sslVpnInternetIp: 'SslVpnInternetIp',
      status: 'Status',
      tag: 'Tag',
      tags: 'Tags',
      vSwitchId: 'VSwitchId',
      vpcId: 'VpcId',
      vpnGatewayId: 'VpnGatewayId',
      vpnType: 'VpnType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoPropagate: 'boolean',
      businessStatus: 'string',
      chargeType: 'string',
      createTime: 'number',
      description: 'string',
      disasterRecoveryInternetIp: 'string',
      disasterRecoveryVSwitchId: 'string',
      enableBgp: 'boolean',
      endTime: 'number',
      eniInstanceIds: DescribeVpnGatewayResponseBodyEniInstanceIds,
      gatewayType: 'string',
      internetIp: 'string',
      ipsecVpn: 'string',
      name: 'string',
      networkType: 'string',
      requestId: 'string',
      reservationData: DescribeVpnGatewayResponseBodyReservationData,
      resourceGroupId: 'string',
      spec: 'string',
      sslMaxConnections: 'number',
      sslVpn: 'string',
      sslVpnInternetIp: 'string',
      status: 'string',
      tag: 'string',
      tags: DescribeVpnGatewayResponseBodyTags,
      vSwitchId: 'string',
      vpcId: 'string',
      vpnGatewayId: 'string',
      vpnType: 'string',
    };
  }

  validate() {
    if(this.eniInstanceIds && typeof (this.eniInstanceIds as any).validate === 'function') {
      (this.eniInstanceIds as any).validate();
    }
    if(this.reservationData && typeof (this.reservationData as any).validate === 'function') {
      (this.reservationData as any).validate();
    }
    if(this.tags && typeof (this.tags as any).validate === 'function') {
      (this.tags as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

