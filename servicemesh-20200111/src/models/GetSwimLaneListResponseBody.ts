// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSwimLaneListResponseBodySwimLaneList extends $dara.Model {
  /**
   * @remarks
   * The name of the swimlane group.
   * 
   * @example
   * test
   */
  groupName?: string;
  /**
   * @remarks
   * The traffic routing rule.
   * 
   * @example
   * [{"Domains":["*"],"RouteName":"r1","MatchRequest":{"Headers":[{"Name":"x-asm-prefer-tag","MatchingMode":"exact","MatchingContent":"s1"}],"URI":{"MatchingMode":"exact","MatchingContent":"/mock"}},"RouteDestinations":[{"Destination":{"Host":"mocka.default.svc.cluster.local","Subset":"s1"}}]},{"Domains":["*"],"RouteName":"hello","MatchRequest":{"Headers":[{"Name":"x-asm-prefer-tag","MatchingMode":"exact","MatchingContent":"s1"}],"URI":{"MatchingMode":"exact","MatchingContent":"/mocktest"}},"RouteDestinations":[{"Destination":{"Host":"mocka.default.svc.cluster.local","Subset":"s1"}}]}]
   */
  ingressRule?: string;
  /**
   * @remarks
   * This parameter is deprecated.
   * 
   * @example
   * mocka.default.svc.cluster.local
   */
  ingressService?: string;
  /**
   * @remarks
   * The label key for the associated service workload. The value is fixed to `ASM_TRAFFIC_TAG`.
   * 
   * @example
   * ASM_TRAFFIC_TAG
   */
  labelSelectorKey?: string;
  /**
   * @remarks
   * The value of the `ASM_TRAFFIC_TAG `label.
   * 
   * @example
   * v1
   */
  labelSelectorValue?: string;
  /**
   * @remarks
   * The name of the swimlane.
   * 
   * @example
   * s1
   */
  name?: string;
  /**
   * @remarks
   * A list of associated services.
   * 
   * @example
   * ["sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mocka","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockb","sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockc"]
   */
  serviceList?: string;
  /**
   * @remarks
   * A list of validation messages for the swimlane. If an issue occurs, such as a service in the swimlane group not existing, this list displays the corresponding validation information. If the configuration is successful and takes effect, \`null\` is returned.
   * 
   * @example
   * [{"code":"CODE_UNEFFECTED_SWIMLANE_LABEL","level":"warning","message":"The label selector defined in the ASMSwimLane has no effect on any workload instance."}]
   */
  validationMessage?: string;
  /**
   * @remarks
   * This parameter is available when the traffic routing policy of the swimlane group is \`weighted\`. The value is a JSON-serialized string that specifies the ingress service domain name and traffic weight for the swimlane.
   * 
   * @example
   * {"RouteDestination":{"Host":"mocka.default.svc.cluster.local","Subset":"s1"},"Weight":40}
   */
  weightedIngressDestinatin?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'GroupName',
      ingressRule: 'IngressRule',
      ingressService: 'IngressService',
      labelSelectorKey: 'LabelSelectorKey',
      labelSelectorValue: 'LabelSelectorValue',
      name: 'Name',
      serviceList: 'ServiceList',
      validationMessage: 'ValidationMessage',
      weightedIngressDestinatin: 'WeightedIngressDestinatin',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      ingressRule: 'string',
      ingressService: 'string',
      labelSelectorKey: 'string',
      labelSelectorValue: 'string',
      name: 'string',
      serviceList: 'string',
      validationMessage: 'string',
      weightedIngressDestinatin: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetSwimLaneListResponseBody extends $dara.Model {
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
   * A list of swimlanes.
   */
  swimLaneList?: GetSwimLaneListResponseBodySwimLaneList[];
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      swimLaneList: 'SwimLaneList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      swimLaneList: { 'type': 'array', 'itemType': GetSwimLaneListResponseBodySwimLaneList },
    };
  }

  validate() {
    if(Array.isArray(this.swimLaneList)) {
      $dara.Model.validateArray(this.swimLaneList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

