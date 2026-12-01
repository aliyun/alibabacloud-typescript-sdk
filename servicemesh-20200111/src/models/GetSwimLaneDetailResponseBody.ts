// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSwimLaneDetailResponseBody extends $dara.Model {
  /**
   * @remarks
   * The traffic routing rule. This rule corresponds to one or more custom routes defined for the ASM gateway.
   * 
   * @example
   * [{"Domains":["*"],"RouteName":"r1","MatchRequest":{"Headers":[{"Name":"x-asm-prefer-tag","MatchingMode":"exact","MatchingContent":"s1"}],"URI":{"MatchingMode":"exact","MatchingContent":"/mock"}},"RouteDestinations":[{"Destination":{"Host":"mocka.default.svc.cluster.local","Subset":"s1"}}]},{"Domains":["*"],"RouteName":"hello","MatchRequest":{"Headers":[{"Name":"x-asm-prefer-tag","MatchingMode":"exact","MatchingContent":"s1"}],"URI":{"MatchingMode":"exact","MatchingContent":"/mocktest"}},"RouteDestinations":[{"Destination":{"Host":"mocka.default.svc.cluster.local","Subset":"s1"}}]}]
   */
  ingressRule?: string;
  /**
   * @remarks
   * This field is deprecated.
   * 
   * @example
   * mocka.default.svc.cluster.local
   */
  ingressService?: string;
  /**
   * @remarks
   * The value is fixed to **ASM_TRAFFIC_TAG**.
   * 
   * @example
   * ASM_TRAFFIC_TAG
   */
  labelSelectorKey?: string;
  /**
   * @remarks
   * The value of the ASM_TRAFFIC_TAG label.
   * 
   * @example
   * v1
   */
  labelSelectorValue?: string;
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
   * A list of all services associated with the swimlane.
   * 
   * @example
   * ["sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mocka","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockb","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockc"]
   */
  servicesList?: string;
  /**
   * @remarks
   * The current status of the swimlane. If the configuration is successful and takes effect, \`null\` is returned. Otherwise, an error message is returned.
   * 
   * @example
   * [{"code":"CODE_UNEFFECTED_SWIMLANE_LABEL","level":"warning","message":"The label selector defined in the ASMSwimLane has no effect on any workload instance."}]
   */
  validationMessage?: string;
  /**
   * @remarks
   * This parameter is available when the traffic routing policy of the swimlane group is \`weighted\`. The value is a JSON string that specifies the domain name of the ingress service and the traffic weight for each swimlane.
   * 
   * @example
   * {"RouteDestination":{"Host":"mocka.default.svc.cluster.local","Subset":"s1"},"Weight":40}
   */
  weightedIngressDestination?: string;
  static names(): { [key: string]: string } {
    return {
      ingressRule: 'IngressRule',
      ingressService: 'IngressService',
      labelSelectorKey: 'LabelSelectorKey',
      labelSelectorValue: 'LabelSelectorValue',
      requestId: 'RequestId',
      servicesList: 'ServicesList',
      validationMessage: 'ValidationMessage',
      weightedIngressDestination: 'WeightedIngressDestination',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ingressRule: 'string',
      ingressService: 'string',
      labelSelectorKey: 'string',
      labelSelectorValue: 'string',
      requestId: 'string',
      servicesList: 'string',
      validationMessage: 'string',
      weightedIngressDestination: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

