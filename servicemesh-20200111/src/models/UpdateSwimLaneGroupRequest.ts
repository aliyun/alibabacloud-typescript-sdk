// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSwimLaneGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the baseline swim lane for the group. This parameter is used only if the group operates in loose mode.
   * 
   * @example
   * s1
   */
  fallbackTarget?: string;
  /**
   * @remarks
   * The name of the swim lane group.
   * 
   * @example
   * test
   */
  groupName?: string;
  /**
   * @remarks
   * The policy for routing requests to the swim lanes in the group. Valid values:
   * 
   * - `weighted`: Specifies a weight-based routing policy. Requests that match a single, group-wide routing rule are routed to different swim lanes based on specified weights.
   * 
   * - `rule-based`: Specifies a rule-based routing policy. Each swim lane has its own routing rule. A request is forwarded to a swim lane only if it matches that swim lane\"s routing rule.
   * 
   * @example
   * weighted
   */
  ingressRoutingStrategy?: string;
  /**
   * @remarks
   * This parameter is not in use.
   */
  serviceLevelFallbackTarget?: string;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c1234567890abcdef1234567890abcdef
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The list of services associated with the swim lane group.
   * 
   * @example
   * ["sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mocka","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockb","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockc"]
   */
  servicesList?: string;
  /**
   * @remarks
   * The routing rule for the entire swim lane group. This parameter is used when the group\"s routing policy is `weighted`.
   * 
   * @example
   * {"Domains":["*"],"MatchRequests":[{"URI":{"MatchingMode":"exact","MatchingContent":"/mock"},"Headers":[{"Name":"test","MatchingMode":"exact","MatchingContent":"yes"}]}]}
   */
  weightedIngressRule?: string;
  static names(): { [key: string]: string } {
    return {
      fallbackTarget: 'FallbackTarget',
      groupName: 'GroupName',
      ingressRoutingStrategy: 'IngressRoutingStrategy',
      serviceLevelFallbackTarget: 'ServiceLevelFallbackTarget',
      serviceMeshId: 'ServiceMeshId',
      servicesList: 'ServicesList',
      weightedIngressRule: 'WeightedIngressRule',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fallbackTarget: 'string',
      groupName: 'string',
      ingressRoutingStrategy: 'string',
      serviceLevelFallbackTarget: 'string',
      serviceMeshId: 'string',
      servicesList: 'string',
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

