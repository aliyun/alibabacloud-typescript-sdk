// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddDnsGtmMonitorRequestIspCityNode extends $dara.Model {
  /**
   * @remarks
   * The city code of the monitoring node.
   * 
   * @example
   * 123
   */
  cityCode?: string;
  /**
   * @remarks
   * The ISP code of the monitoring node.
   * 
   * @example
   * 123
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

export class AddDnsGtmMonitorRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the address pool. <props="china">You can obtain the ID by calling the [DescribeDnsGtmInstanceAddressPools](https://www.alibabacloud.com/help/en/dns/api-alidns-2015-01-09-describednsgtminstanceaddresspools) operation.
   * <props="intl">You can obtain the ID by calling the [DescribeDnsGtmInstanceAddressPools](https://www.alibabacloud.com/help/zh/dns/api-alidns-2015-01-09-describednsgtminstanceaddresspools?spm=a2c63.p38356.help-menu-search-29697.d_0) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * po**
   */
  addrPoolId?: string;
  /**
   * @remarks
   * The number of consecutive health checks.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  evaluationCount?: number;
  /**
   * @remarks
   * The health check interval. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 60
   */
  interval?: number;
  /**
   * @remarks
   * The list of monitoring city nodes.
   * 
   * This parameter is required.
   */
  ispCityNode?: AddDnsGtmMonitorRequestIspCityNode[];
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
   * The extension information, including the parameters required for health checks of different protocols:
   * 
   * - HTTP(S):
   * 
   * 	- port: the Health Check Port.
   * 	- host: the host Settings.
   * 	- path: the URL path.
   * 	- code: If the return code is greater than a certain value, the health check is considered failed.
   * 	- failureRate: the failure rate.
   * 	- sni: specifies whether to enable Server Name Indication (SNI). This parameter is valid only when the protocol is HTTPS. Valid values:
   * 	    - true: enabled.
   * 	    - false: disabled.
   * 	- nodeType: the type of the health check monitoring node when the IPAM pool type is DOMAIN. Valid values:
   * 	    - IPV4
   * 	    - IPV6
   * 
   * - PING:
   * 
   * 	- failureRate: the failure rate.
   * 	- packetNum: the number of ping packets.
   * 	- packetLossRate: the ping packet loss rate.
   * 	- nodeType: the type of the health check monitoring node when the IPAM pool type is DOMAIN. Valid values:
   * 	    - IPV4
   * 	    - IPV6
   * 
   * - TCP:
   * 
   * 	- port: the Health Check Port.
   * 	- failureRate: the failure rate.
   * 	- nodeType: the type of the health check monitoring node when the IPAM pool type is DOMAIN. Valid values:
   * 	    - IPV4
   * 	    - IPV6
   * > This field must be specified as a JSON character string.
   * 
   * This parameter is required.
   * 
   * @example
   * {"failureRate":50,"port":80}
   */
  monitorExtendInfo?: string;
  /**
   * @remarks
   * The protocol used for the health check. Valid values:
   * 
   * - HTTP
   * - HTTPS
   * - PING
   * - TCP
   * 
   * This parameter is required.
   * 
   * @example
   * TCP
   */
  protocolType?: string;
  /**
   * @remarks
   * The timeout period. Unit: milliseconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 3000
   */
  timeout?: number;
  static names(): { [key: string]: string } {
    return {
      addrPoolId: 'AddrPoolId',
      evaluationCount: 'EvaluationCount',
      interval: 'Interval',
      ispCityNode: 'IspCityNode',
      lang: 'Lang',
      monitorExtendInfo: 'MonitorExtendInfo',
      protocolType: 'ProtocolType',
      timeout: 'Timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addrPoolId: 'string',
      evaluationCount: 'number',
      interval: 'number',
      ispCityNode: { 'type': 'array', 'itemType': AddDnsGtmMonitorRequestIspCityNode },
      lang: 'string',
      monitorExtendInfo: 'string',
      protocolType: 'string',
      timeout: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.ispCityNode)) {
      $dara.Model.validateArray(this.ispCityNode);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

