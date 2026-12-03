// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInstanceSpecsResponseBodyInstanceSpecs extends $dara.Model {
  /**
   * @remarks
   * The clean bandwidth. Unit: Mbit/s.
   * 
   * @example
   * 100
   */
  bandwidthMbps?: number;
  /**
   * @remarks
   * The basic protection bandwidth. Unit: Gbit/s.
   * 
   * @example
   * 30
   */
  baseBandwidth?: number;
  /**
   * @remarks
   * The minimum mitigation bandwidth.
   * 
   * @example
   * 100
   */
  baseProtectionBandwidth?: number;
  /**
   * @remarks
   * The concurrent connections limit of the instance.
   * 
   * @example
   * 100000
   */
  connLimit?: number;
  /**
   * @remarks
   * The new connections limit of the instance.
   * 
   * @example
   * 5000
   */
  cpsLimit?: number;
  /**
   * @remarks
   * The number of available advanced mitigation sessions for the current month. A value of **-1** indicates an unlimited number of sessions.
   * 
   * 
   * > This parameter is returned only when the **RegionId** request parameter is set to **ap-southeast-1**, which indicates that Anti-DDoS Pro or Anti-DDoS Premium instances outside the Chinese mainland are queried.
   * 
   * @example
   * 2
   */
  defenseCount?: number;
  /**
   * @remarks
   * The number of domain names that can be protected by the instance.
   * 
   * @example
   * 50
   */
  domainLimit?: number;
  /**
   * @remarks
   * The burstable protection bandwidth. Unit: Gbit/s.
   * 
   * @example
   * 30
   */
  elasticBandwidth?: number;
  /**
   * @remarks
   * The burstable clean bandwidth. Unit: Mbit/s.
   * 
   * @example
   * 300
   */
  elasticBw?: number;
  /**
   * @remarks
   * The billing method for the burstable clean bandwidth of the instance. Valid values:
   * 
   * - **day**: daily 95th percentile metering method.
   * - **month**: monthly 95th percentile metering method.
   * 
   * @example
   * day
   */
  elasticBwModel?: string;
  /**
   * @remarks
   * The burstable QPS. Unit: QPS.
   * 
   * @example
   * 10
   */
  elasticQps?: number;
  /**
   * @remarks
   * The billing method for the burstable QPS of the instance. Valid values:
   * 
   * - **day**: daily 95th percentile metering method.
   * - **month**: monthly 95th percentile metering method.
   * 
   * @example
   * day
   */
  elasticQpsMode?: string;
  /**
   * @remarks
   * The feature edition of the instance. Valid values:
   * 
   * - **default**: Standard feature edition.
   * - **enhance**: Enhanced feature edition.
   * - **cnhk**: Acceleration line.
   * - **cnhk_default**: Standard secure acceleration line feature.
   * - **cnhk_enhance**: Enhanced secure acceleration line feature.
   * 
   * @example
   * default
   */
  functionVersion?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * @example
   * ddoscoo-cn-zvp2eibz****
   */
  instanceId?: string;
  /**
   * @remarks
   * The number of ports that can be protected by the instance.
   * 
   * @example
   * 50
   */
  portLimit?: number;
  /**
   * @remarks
   * The clean queries per second (QPS).
   * 
   * @example
   * 3000
   */
  qpsLimit?: number;
  /**
   * @remarks
   * The clean bandwidth throttling limit of the instance. Valid values: 0 to 15360. A value of 0 indicates that no throttling is applied. Unit: Mbit/s.
   * 
   * @example
   * 0
   */
  realLimitBw?: number;
  /**
   * @remarks
   * The number of sites that can be protected by the instance.
   * 
   * @example
   * 5
   */
  siteLimit?: number;
  static names(): { [key: string]: string } {
    return {
      bandwidthMbps: 'BandwidthMbps',
      baseBandwidth: 'BaseBandwidth',
      baseProtectionBandwidth: 'BaseProtectionBandwidth',
      connLimit: 'ConnLimit',
      cpsLimit: 'CpsLimit',
      defenseCount: 'DefenseCount',
      domainLimit: 'DomainLimit',
      elasticBandwidth: 'ElasticBandwidth',
      elasticBw: 'ElasticBw',
      elasticBwModel: 'ElasticBwModel',
      elasticQps: 'ElasticQps',
      elasticQpsMode: 'ElasticQpsMode',
      functionVersion: 'FunctionVersion',
      instanceId: 'InstanceId',
      portLimit: 'PortLimit',
      qpsLimit: 'QpsLimit',
      realLimitBw: 'RealLimitBw',
      siteLimit: 'SiteLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bandwidthMbps: 'number',
      baseBandwidth: 'number',
      baseProtectionBandwidth: 'number',
      connLimit: 'number',
      cpsLimit: 'number',
      defenseCount: 'number',
      domainLimit: 'number',
      elasticBandwidth: 'number',
      elasticBw: 'number',
      elasticBwModel: 'string',
      elasticQps: 'number',
      elasticQpsMode: 'string',
      functionVersion: 'string',
      instanceId: 'string',
      portLimit: 'number',
      qpsLimit: 'number',
      realLimitBw: 'number',
      siteLimit: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInstanceSpecsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The specifications of the Anti-DDoS Pro or Anti-DDoS Premium instances.
   */
  instanceSpecs?: DescribeInstanceSpecsResponseBodyInstanceSpecs[];
  /**
   * @remarks
   * The request ID. This ID is a unique identifier generated by Alibaba Cloud for the request and can be used to troubleshoot issues.
   * 
   * @example
   * 4E3A9B5F-5DDB-593D-A1E6-F1F451DB5E0B
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      instanceSpecs: 'InstanceSpecs',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      instanceSpecs: { 'type': 'array', 'itemType': DescribeInstanceSpecsResponseBodyInstanceSpecs },
      requestId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.instanceSpecs)) {
      $dara.Model.validateArray(this.instanceSpecs);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

