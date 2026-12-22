// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDnsGtmAddressPoolRequestAddr extends $dara.Model {
  /**
   * @remarks
   * The address.
   * 
   * This parameter is required.
   * 
   * @example
   * 223.5.XX.XX
   */
  addr?: string;
  /**
   * @remarks
   * The attribution information of the address, in JSON string format.
   * 
   * - lineCode: the code of the line to which the address belongs.
   * - lineCodeRectifyType: the rectification type of the line to which the address belongs. Default value: AUTO. Valid values:
   *     - NO_NEED: no rectification.
   *     - RECTIFIED: rectified.
   *     - AUTO: automatic rectification.
   * 
   * This parameter is required.
   * 
   * @example
   * {"lineCodeRectifyType":"AUTO", "lineCode":[]}
   */
  attributeInfo?: string;
  /**
   * @remarks
   * The weight of the address.
   * 
   * @example
   * 1
   */
  lbaWeight?: number;
  /**
   * @remarks
   * The mode of the address. Valid values:
   * 
   * - SMART: intelligent return.
   * - ONLINE: always online.
   * - OFFLINE: always offline.
   * 
   * This parameter is required.
   * 
   * @example
   * SMART
   */
  mode?: string;
  /**
   * @remarks
   * The description of the address.
   * 
   * @example
   * test
   */
  remark?: string;
  static names(): { [key: string]: string } {
    return {
      addr: 'Addr',
      attributeInfo: 'AttributeInfo',
      lbaWeight: 'LbaWeight',
      mode: 'Mode',
      remark: 'Remark',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addr: 'string',
      attributeInfo: 'string',
      lbaWeight: 'number',
      mode: 'string',
      remark: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddDnsGtmAddressPoolRequestIspCityNode extends $dara.Model {
  /**
   * @remarks
   * The code of the city. When MonitorStatus is set to OPEN, CityCode cannot be empty.
   * 
   * For specific valid values, refer to the response data of the DescribeDnsGtmMonitorAvailableConfig operation.
   * 
   * @example
   * 503
   */
  cityCode?: string;
  /**
   * @remarks
   * The code of the ISP. When MonitorStatus is set to OPEN, IspCode cannot be empty.
   * For specific valid values, refer to the response data of the DescribeDnsGtmMonitorAvailableConfig operation.
   * 
   * @example
   * 465
   */
  ispCode?: string;
  static names(): { [key: string]: string } {
    return {
      cityCode: 'CityCode',
      ispCode: 'IspCode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cityCode: 'string',
      ispCode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class AddDnsGtmAddressPoolRequest extends $dara.Model {
  /**
   * @remarks
   * The list of addresses in the address pool.
   * 
   * This parameter is required.
   */
  addr?: AddDnsGtmAddressPoolRequestAddr[];
  /**
   * @remarks
   * The number of consecutive health check failures.
   * 
   * @example
   * 2
   */
  evaluationCount?: number;
  /**
   * @remarks
   * The instance ID. <props="china">You can obtain the instance ID by calling the [DescribeDnsGtmInstances](https://www.alibabacloud.com/help/en/dns/api-alidns-2015-01-09-describednsgtminstances) operation.
   * <props="intl">You can obtain the instance ID by calling the [DescribeDnsGtmInstances](https://www.alibabacloud.com/help/zh/dns/api-alidns-2015-01-09-describednsgtminstances?spm=a2c63.p38356.help-menu-search-29697.d_0) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * gtm-cn-cs02xyk****
   */
  instanceId?: string;
  /**
   * @remarks
   * The health check interval. Unit: seconds.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The list of monitoring nodes in cities. When MonitorStatus is set to OPEN, at least one valid node must be configured in the node list.
   */
  ispCityNode?: AddDnsGtmAddressPoolRequestIspCityNode[];
  /**
   * @remarks
   * The language of specific response parameters. Default value: en. Valid values: en, zh, and ja.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The load balancing policy. Valid values:
   * 
   * - ALL_RR: returns all addresses.
   * - RATIO: returns addresses based on weights.
   * 
   * This parameter is required.
   * 
   * @example
   * ALL_RR
   */
  lbaStrategy?: string;
  /**
   * @remarks
   * The extension information, which includes the parameters required for health checks of different protocols:
   * - HTTP or HTTPS:
   * 
   * 	- port: Health Check Port.
   * 	- host: Host Settings.
   * 	- path: the URL path.
   * 	- code: the return code. A value greater than this return code is considered abnormal. Valid values: 400 and 500.
   * 	- failureRate: the failed rate.
   * 	- sni: specifies whether to enable Server Name Indication (SNI). This parameter is only used for the HTTPS protocol. Valid values:
   * 	    - true: enables SNI.
   * 	    - Other values: disables SNI.
   * 	- nodeType: the type of the monitoring node used for health checks when the IPAM pool type is DOMAIN. Valid values:
   * 	    - IPV4
   * 	    - IPV6
   * 
   * - PING:
   * 
   * 	- failureRate: the failed rate.
   * 	- packetNum: the number of ping packets.
   * 	- packetLossRate: the packet loss rate threshold.
   * 	- nodeType: the type of the monitoring node used for health checks when the IPAM pool type is DOMAIN. Valid values:
   * 	    - IPV4
   * 	    - IPV6
   * 
   * - TCP:
   * 
   * 	- port: Health Check Port.
   * 	- failureRate: the failed rate.
   * 	- nodeType: the type of the monitoring node used for health checks when the IPAM pool type is DOMAIN. Valid values:
   * 	    - IPV4
   * 	    - IPV6
   * 
   * @example
   * {"failureRate":50,"port":80}
   */
  monitorExtendInfo?: string;
  /**
   * @remarks
   * The enabling status of health checks. Default value: CLOSE. If this parameter is set to OPEN, the health check configuration is verified. Otherwise, the configuration is discarded. Valid values:
   * 
   * - OPEN: enabled.
   * - CLOSE: shutdown.
   * 
   * @example
   * OPEN
   */
  monitorStatus?: string;
  /**
   * @remarks
   * The name of the address pool.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The protocol used for health checks. Valid values:
   * 
   * - HTTP
   * - HTTPS
   * - PING
   * - TCP
   * 
   * @example
   * TCP
   */
  protocolType?: string;
  /**
   * @remarks
   * The timeout period. Unit: milliseconds.
   * 
   * @example
   * 2000
   */
  timeout?: number;
  /**
   * @remarks
   * The type of the address pool. Valid values:
   * 
   * - IPV4: IPv4 address
   * - IPV6: IPv6 address
   * - DOMAIN: domain name
   * 
   * This parameter is required.
   * 
   * @example
   * IPV4
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      addr: 'Addr',
      evaluationCount: 'EvaluationCount',
      instanceId: 'InstanceId',
      interval: 'Interval',
      ispCityNode: 'IspCityNode',
      lang: 'Lang',
      lbaStrategy: 'LbaStrategy',
      monitorExtendInfo: 'MonitorExtendInfo',
      monitorStatus: 'MonitorStatus',
      name: 'Name',
      protocolType: 'ProtocolType',
      timeout: 'Timeout',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addr: { 'type': 'array', 'itemType': AddDnsGtmAddressPoolRequestAddr },
      evaluationCount: 'number',
      instanceId: 'string',
      interval: 'number',
      ispCityNode: { 'type': 'array', 'itemType': AddDnsGtmAddressPoolRequestIspCityNode },
      lang: 'string',
      lbaStrategy: 'string',
      monitorExtendInfo: 'string',
      monitorStatus: 'string',
      name: 'string',
      protocolType: 'string',
      timeout: 'number',
      type: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.addr)) {
      $dara.Model.validateArray(this.addr);
    }
    if(Array.isArray(this.ispCityNode)) {
      $dara.Model.validateArray(this.ispCityNode);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

