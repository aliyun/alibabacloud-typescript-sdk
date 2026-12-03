// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateLoadBalancerShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The back-to-origin configuration across origin address pools.
   * 
   * @example
   * {\"FailoverAcrossPools\":false,\"OriginLevelRetry\":false}
   */
  adaptiveRoutingShrink?: string;
  /**
   * @remarks
   * The list of default address pool IDs.
   * 
   * @example
   * [3663464047454144,3663468184021312]
   */
  defaultPoolsShrink?: string;
  /**
   * @remarks
   * The detailed description of the load balancer, which facilitates management and identification.
   * 
   * @example
   * Load Balancer Description
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether the load balancer is enabled. Valid values:
   * 
   * - true: Enabled.
   * - false: Disabled.
   * 
   * @example
   * true
   */
  enabled?: boolean;
  /**
   * @remarks
   * The fallback address pool ID. Traffic is routed to this pool when all other pools are unavailable.
   * 
   * @example
   * 96228666776****
   */
  fallbackPool?: number;
  /**
   * @remarks
   * The load balancer ID. You can invoke the [ListLoadBalancers](https://help.aliyun.com/document_detail/2868897.html) operation to obtain the load balancer ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 95913670174****
   */
  id?: number;
  /**
   * @remarks
   * The monitor configuration, which is used for health checks.
   */
  monitorShrink?: string;
  /**
   * @remarks
   * The weighted round-robin configuration, which is used to control the traffic distribution weights of different address pools.
   * 
   * @example
   * {\"PoolWeights\":{},\"DefaultWeight\":50}
   */
  randomSteeringShrink?: string;
  /**
   * @remarks
   * The address pools corresponding to the primary regions.
   * 
   * @example
   * {
   *   "ENAM": [
   *     12345678****
   *   ],
   *   "WNAM": [
   *     23456789****,
   *     23456789****
   *   ]
   * }
   */
  regionPools?: any;
  /**
   * @remarks
   * The list of rule configurations, which is used to define behavior overrides under specific conditions.
   * 
   * **if can be null:**
   * false
   */
  rulesShrink?: string;
  /**
   * @remarks
   * The session persistence configuration. Valid values:
   * - off: Disabled.
   * - ip: Session persistence based on IP address.
   * - cookie: Session persistence based on cookie.
   * - http_header: Session persistence based on HTTP header.
   * 
   * @example
   * ip
   */
  sessionAffinity?: string;
  /**
   * @remarks
   * The site ID. You can obtain the site ID by calling the [ListSites](~~ListSites~~) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 1159101787****
   */
  siteId?: number;
  /**
   * @remarks
   * The load balancing policy. Valid values:
   * 
   * - geo: Geographic routing policy.
   * - random: Weighted round-robin policy.
   * - order: Active/standby policy.
   * 
   * @example
   * order
   */
  steeringPolicy?: string;
  /**
   * @remarks
   * The address pools corresponding to the secondary regions. When multiple secondary regions share the same set of address pools, you can concatenate multiple secondary regions with commas to use as the key.
   * 
   * @example
   * {"AL,MO": [92298024898****],"CN-SH,CN-SX,CN-SC":[92304347804****,92843536908****]}
   */
  subRegionPools?: any;
  /**
   * @remarks
   * The time-to-live (TTL) value of the DNS record. Default value: 30. Valid values: 10 to 600.
   * 
   * @example
   * 300
   */
  ttl?: number;
  static names(): { [key: string]: string } {
    return {
      adaptiveRoutingShrink: 'AdaptiveRouting',
      defaultPoolsShrink: 'DefaultPools',
      description: 'Description',
      enabled: 'Enabled',
      fallbackPool: 'FallbackPool',
      id: 'Id',
      monitorShrink: 'Monitor',
      randomSteeringShrink: 'RandomSteering',
      regionPools: 'RegionPools',
      rulesShrink: 'Rules',
      sessionAffinity: 'SessionAffinity',
      siteId: 'SiteId',
      steeringPolicy: 'SteeringPolicy',
      subRegionPools: 'SubRegionPools',
      ttl: 'Ttl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adaptiveRoutingShrink: 'string',
      defaultPoolsShrink: 'string',
      description: 'string',
      enabled: 'boolean',
      fallbackPool: 'number',
      id: 'number',
      monitorShrink: 'string',
      randomSteeringShrink: 'string',
      regionPools: 'any',
      rulesShrink: 'string',
      sessionAffinity: 'string',
      siteId: 'number',
      steeringPolicy: 'string',
      subRegionPools: 'any',
      ttl: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

