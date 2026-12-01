// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSwimLaneGroupListResponseBodySwimLaneGroupList extends $dara.Model {
  /**
   * @remarks
   * The name of the baseline traffic lane for the traffic lane group. This parameter applies only if the group is in loose mode (`IsPermissive` is `true`).
   * 
   * @example
   * s1
   */
  fallbackTarget?: string;
  /**
   * @remarks
   * The name of the traffic lane group.
   * 
   * @example
   * test
   */
  groupName?: string;
  /**
   * @remarks
   * The name of the ASM gateway.
   * 
   * @example
   * ingressgateway
   */
  ingressGatewayName?: string;
  /**
   * @remarks
   * The policy for shifting traffic to different traffic lanes within the traffic lane group. Valid values:
   * 
   * - `weighted`: A policy that distributes traffic based on weights. A single rule matches requests, and the policy then distributes matched requests to different traffic lanes based on specified proportions.
   * 
   * - `rule-based`: A policy that routes traffic based on specific rules. Each traffic lane has a unique matching rule, and a request is routed to a lane only if it matches that lane\"s rule.
   * 
   * @example
   * weighted
   */
  ingressRoutingStrategy?: string;
  /**
   * @remarks
   * The type of ingress gateway. Only ASM gateways support traffic shifting. The value must be `ASM`.
   * 
   * @example
   * ASM
   */
  ingressType?: string;
  /**
   * @remarks
   * Specifies whether the traffic lane group is in loose mode.
   * 
   * @example
   * false
   */
  isPermissive?: boolean;
  /**
   * @remarks
   * The request header for traffic shifting when the traffic lane group is in loose mode.
   * 
   * @example
   * x-asm-prefer-tag
   */
  routeHeader?: string;
  /**
   * @remarks
   * Specifies a fallback version for each service. This setting overrides the group-level fallback policy.
   * 
   * @example
   * {"bbbbbbb/ccccccc":"v9","bbbbbbb/ddddddddddd":"v9","bbbbbbb/eeeeeee":"v9","bbbbbbb/fffffff":"v9"}
   */
  serviceLevelFallbackTarget?: string;
  /**
   * @remarks
   * A serialized JSON string that lists the services associated with the traffic lane group.
   * 
   * @example
   * ["sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mocka","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockb","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockc"]
   */
  serviceList?: string;
  /**
   * @remarks
   * A serialized JSON string. Each key represents a label key that is common to all services in the traffic lane group. The corresponding value is an array of all possible values for that label key.
   * 
   * @example
   * {"ASM_TRAFFIC_TAG":["v2","v3","v1"],"version":["v3","v1","v2"]}
   */
  swimLaneLabels?: string;
  /**
   * @remarks
   * The request header for trace pass-through in a traffic lane group that is in loose mode.
   * 
   * @example
   * my-request-id
   */
  traceHeader?: string;
  /**
   * @remarks
   * The traffic shifting rule for the entire traffic lane group. This parameter applies only when the traffic shifting policy is `weighted`.
   * 
   * @example
   * {"Domains":["*"],"MatchRequests":[{"URI":{"MatchingMode":"exact","MatchingContent":"/mock"},"Headers":[{"Name":"test","MatchingMode":"exact","MatchingContent":"yes"}]}]}
   */
  weightedIngressRule?: string;
  static names(): { [key: string]: string } {
    return {
      fallbackTarget: 'FallbackTarget',
      groupName: 'GroupName',
      ingressGatewayName: 'IngressGatewayName',
      ingressRoutingStrategy: 'IngressRoutingStrategy',
      ingressType: 'IngressType',
      isPermissive: 'IsPermissive',
      routeHeader: 'RouteHeader',
      serviceLevelFallbackTarget: 'ServiceLevelFallbackTarget',
      serviceList: 'ServiceList',
      swimLaneLabels: 'SwimLaneLabels',
      traceHeader: 'TraceHeader',
      weightedIngressRule: 'WeightedIngressRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fallbackTarget: 'string',
      groupName: 'string',
      ingressGatewayName: 'string',
      ingressRoutingStrategy: 'string',
      ingressType: 'string',
      isPermissive: 'boolean',
      routeHeader: 'string',
      serviceLevelFallbackTarget: 'string',
      serviceList: 'string',
      swimLaneLabels: 'string',
      traceHeader: 'string',
      weightedIngressRule: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSwimLaneGroupListResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * yyyy
   */
  requestId?: string;
  /**
   * @remarks
   * A list of traffic lane groups.
   */
  swimLaneGroupList?: GetSwimLaneGroupListResponseBodySwimLaneGroupList[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      swimLaneGroupList: 'SwimLaneGroupList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      swimLaneGroupList: { 'type': 'array', 'itemType': GetSwimLaneGroupListResponseBodySwimLaneGroupList },
    };
  }

  validate() {
    if(Array.isArray(this.swimLaneGroupList)) {
      $dara.Model.validateArray(this.swimLaneGroupList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

