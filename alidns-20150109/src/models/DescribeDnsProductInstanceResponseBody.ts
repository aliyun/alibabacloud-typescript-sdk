// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDnsProductInstanceResponseBodyDnsServers extends $dara.Model {
  dnsServer?: string[];
  static names(): { [key: string]: string } {
    return {
      dnsServer: 'DnsServer',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dnsServer: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.dnsServer)) {
      $dara.Model.validateArray(this.dnsServer);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeDnsProductInstanceResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether auto-renewal is enabled for the instance.
   * 
   * - true: Auto-renewal is enabled.
   * 
   * - false: Auto-renewal is disabled.
   * 
   * @example
   * true
   */
  autoRenewal?: boolean;
  /**
   * @remarks
   * The number of times the domain name bound to the paid DNS instance can be changed. This parameter is applicable to users of the Custom Edition.
   * 
   * @example
   * 3
   */
  bindCount?: number;
  /**
   * @remarks
   * The number of domain names that can be bound to the paid DNS instance. This parameter is applicable to users of the Personal Edition and Enterprise Ultimate Edition.
   * 
   * @example
   * 5
   */
  bindDomainCount?: number;
  /**
   * @remarks
   * The number of domain names that are bound to the paid DNS instance. This parameter is applicable to users of the Personal Edition and Enterprise Ultimate Edition.
   * 
   * @example
   * 3
   */
  bindDomainUsedCount?: number;
  /**
   * @remarks
   * The number of times the domain name bound to the paid DNS instance has been changed. This parameter is applicable to users of the Custom Edition.
   * 
   * @example
   * 1
   */
  bindUsedCount?: number;
  /**
   * @remarks
   * The DNS protection traffic. Unit: Gbit/s.
   * 
   * @example
   * 50
   */
  DDosDefendFlow?: number;
  /**
   * @remarks
   * The DNS protection queries per second (QPS). Unit: 10,000 QPS. This parameter is applicable to users of the Custom Edition.
   * 
   * @example
   * 50
   */
  DDosDefendQuery?: number;
  /**
   * @remarks
   * The load balancing capacity, which indicates the number of IP addresses supported for a single domain name and a single line.
   * 
   * @example
   * 15
   */
  dnsSLBCount?: number;
  /**
   * @remarks
   * The DNS security level. Valid values:
   * - no: None.
   * - basic: Basic protection against DNS attacks.
   * - advanced: Best-effort protection against DNS attacks.
   * 
   * @example
   * advanced
   */
  dnsSecurity?: string;
  dnsServers?: DescribeDnsProductInstanceResponseBodyDnsServers;
  /**
   * @remarks
   * The bound domain name.
   * 
   * If this parameter is empty, no domain name is bound.
   * 
   * @example
   * example.com
   */
  domain?: string;
  /**
   * @remarks
   * The instance type. Valid values:
   * - PUBLIC: authoritative hosted domain name instance
   * - CACHE: authoritative proxy domain name instance
   * 
   * @example
   * PUBLIC
   */
  domainType?: string;
  /**
   * @remarks
   * The time when the instance expires. The time is displayed in UTC in the YYYY-MM-DDTHH:mmZ format.
   * 
   * @example
   * 2015-12-12T09:23Z
   */
  endTime?: string;
  /**
   * @remarks
   * The time when the instance expires. The value is a UNIX timestamp.
   * 
   * @example
   * 1474335170000
   */
  endTimestamp?: number;
  /**
   * @remarks
   * Indicates whether Global Server Load Balancing (GSLB) is enabled.
   * 
   * - true: GSLB is enabled.
   * 
   * - false: GSLB is disabled.
   * 
   * @example
   * true
   */
  gslb?: boolean;
  /**
   * @remarks
   * The list of ISP lines for DNS resolution requests.
   * 
   * - China Telecom
   * - China Mobile
   * - China Unicom
   * - China Education and Research Network (CERNET)
   * - China Broadnet
   * - Dr. Peng Telecom&Media Group
   * 
   * @example
   * China Telecom
   */
  ISPLines?: string;
  /**
   * @remarks
   * The list of ISP regional lines for DNS resolution requests.
   * - China Telecom (province)
   * - China Mobile (province)
   * - China Unicom (province)
   * - CERNET (province)
   * 
   * @example
   * China Telecom_Zhejiang
   */
  ISPRegionLines?: string;
  /**
   * @remarks
   * The blackhole filtering status of the domain name.
   * 
   * - true: The domain name is under blackhole filtering.
   * 
   * - false: The domain name is not under blackhole filtering.
   * 
   * @example
   * false
   */
  inBlackHole?: boolean;
  /**
   * @remarks
   * The traffic scrubbing status of the domain name.
   * - true: The domain name is under traffic scrubbing.
   * - false: The domain name is not under traffic scrubbing.
   * 
   * @example
   * false
   */
  inClean?: boolean;
  /**
   * @remarks
   * The ID of the Alibaba Cloud DNS instance.
   * 
   * @example
   * i-8fxxx
   */
  instanceId?: string;
  /**
   * @remarks
   * The monitoring frequency. Unit: minutes.
   * 
   * @example
   * 50
   */
  monitorFrequency?: number;
  /**
   * @remarks
   * The number of monitoring nodes.
   * 
   * @example
   * 5
   */
  monitorNodeCount?: number;
  /**
   * @remarks
   * The number of monitoring tasks.
   * 
   * @example
   * 2
   */
  monitorTaskCount?: number;
  /**
   * @remarks
   * The overseas DNS protection traffic. Unit: Gbit/s.
   * 
   * @example
   * 1
   */
  overseaDDosDefendFlow?: number;
  /**
   * @remarks
   * The overseas lines.
   * 
   * @example
   * Overseas continents
   */
  overseaLine?: string;
  /**
   * @remarks
   * The billing method.
   * 
   * @example
   * Subscription
   */
  paymentType?: string;
  /**
   * @remarks
   * Indicates whether regional lines are supported.
   * 
   * - true: Regional lines are supported.
   * 
   * - false: Regional lines are not supported.
   * 
   * @example
   * true
   */
  regionLines?: boolean;
  /**
   * @remarks
   * The unique request ID.
   * 
   * @example
   * 536E9CAD-DB30-4647-AC87-xxxxxxx
   */
  requestId?: string;
  /**
   * @remarks
   * The list of search engine lines for DNS resolution requests.
   * - Google
   * - Baidu
   * - Bing
   * - Youdao
   * 
   * @example
   * Google
   */
  searchEngineLines?: string;
  /**
   * @remarks
   * The purchase time. The time is displayed in UTC in the YYYY-MM-DDTHH:mmZ format.
   * 
   * @example
   * 2015-12-12T09:23Z
   */
  startTime?: string;
  /**
   * @remarks
   * The purchase time of the instance. The value is a timestamp.
   * 
   * @example
   * 1474335170000
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The subdomain level.
   * 
   * @example
   * 6
   */
  subDomainLevel?: number;
  /**
   * @remarks
   * The minimum time-to-live (TTL) value. Unit: seconds.
   * 
   * @example
   * 10
   */
  TTLMinValue?: number;
  /**
   * @remarks
   * The number of URL forwarding records.
   * 
   * @example
   * 20
   */
  URLForwardCount?: number;
  /**
   * @remarks
   * The code of the Alibaba Cloud DNS edition.
   * 
   * @example
   * version1
   */
  versionCode?: string;
  /**
   * @remarks
   * The name of the Alibaba Cloud DNS edition.
   * 
   * @example
   * Enterprise Ultimate Edition
   */
  versionName?: string;
  static names(): { [key: string]: string } {
    return {
      autoRenewal: 'AutoRenewal',
      bindCount: 'BindCount',
      bindDomainCount: 'BindDomainCount',
      bindDomainUsedCount: 'BindDomainUsedCount',
      bindUsedCount: 'BindUsedCount',
      DDosDefendFlow: 'DDosDefendFlow',
      DDosDefendQuery: 'DDosDefendQuery',
      dnsSLBCount: 'DnsSLBCount',
      dnsSecurity: 'DnsSecurity',
      dnsServers: 'DnsServers',
      domain: 'Domain',
      domainType: 'DomainType',
      endTime: 'EndTime',
      endTimestamp: 'EndTimestamp',
      gslb: 'Gslb',
      ISPLines: 'ISPLines',
      ISPRegionLines: 'ISPRegionLines',
      inBlackHole: 'InBlackHole',
      inClean: 'InClean',
      instanceId: 'InstanceId',
      monitorFrequency: 'MonitorFrequency',
      monitorNodeCount: 'MonitorNodeCount',
      monitorTaskCount: 'MonitorTaskCount',
      overseaDDosDefendFlow: 'OverseaDDosDefendFlow',
      overseaLine: 'OverseaLine',
      paymentType: 'PaymentType',
      regionLines: 'RegionLines',
      requestId: 'RequestId',
      searchEngineLines: 'SearchEngineLines',
      startTime: 'StartTime',
      startTimestamp: 'StartTimestamp',
      subDomainLevel: 'SubDomainLevel',
      TTLMinValue: 'TTLMinValue',
      URLForwardCount: 'URLForwardCount',
      versionCode: 'VersionCode',
      versionName: 'VersionName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      autoRenewal: 'boolean',
      bindCount: 'number',
      bindDomainCount: 'number',
      bindDomainUsedCount: 'number',
      bindUsedCount: 'number',
      DDosDefendFlow: 'number',
      DDosDefendQuery: 'number',
      dnsSLBCount: 'number',
      dnsSecurity: 'string',
      dnsServers: DescribeDnsProductInstanceResponseBodyDnsServers,
      domain: 'string',
      domainType: 'string',
      endTime: 'string',
      endTimestamp: 'number',
      gslb: 'boolean',
      ISPLines: 'string',
      ISPRegionLines: 'string',
      inBlackHole: 'boolean',
      inClean: 'boolean',
      instanceId: 'string',
      monitorFrequency: 'number',
      monitorNodeCount: 'number',
      monitorTaskCount: 'number',
      overseaDDosDefendFlow: 'number',
      overseaLine: 'string',
      paymentType: 'string',
      regionLines: 'boolean',
      requestId: 'string',
      searchEngineLines: 'string',
      startTime: 'string',
      startTimestamp: 'number',
      subDomainLevel: 'number',
      TTLMinValue: 'number',
      URLForwardCount: 'number',
      versionCode: 'string',
      versionName: 'string',
    };
  }

  validate() {
    if(this.dnsServers && typeof (this.dnsServers as any).validate === 'function') {
      (this.dnsServers as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

