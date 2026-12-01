// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateSwimLaneGroupRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the swimlane group.
   * 
   * This parameter is required.
   * 
   * @example
   * test
   */
  groupName?: string;
  /**
   * @remarks
   * The name of the ASM gateway used for traffic routing. A gateway rule that has the same name as the ASM gateway is required. For ASM instances of v1.17.2.28 or later, you can specify the name of a gateway rule. The gateway rule does not need to have the same name as the ASM gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * ingressgateway
   */
  ingressGatewayName?: string;
  /**
   * @remarks
   * The namespace of the gateway rule used to route traffic for the swimlane group. This parameter is available for ASM instances of v1.17.2.28 or later.
   * 
   * @example
   * istio-system
   */
  ingressGatewayNamespace?: string;
  /**
   * @remarks
   * The type of Ingress traffic. Only ASM gateways are supported.
   * 
   * This parameter is required.
   * 
   * @example
   * ASM
   */
  ingressType?: string;
  /**
   * @remarks
   * Specifies whether to create the swimlane in loose mode.
   * 
   * @example
   * false
   */
  isPermissive?: boolean;
  /**
   * @remarks
   * The request header for routing traffic in a loose-mode swimlane group. This parameter is required if IsPermissive is set to true.
   * 
   * @example
   * x-asm-prefer-tag
   */
  routeHeader?: string;
  /**
   * @remarks
   * The ID of the Service Mesh (ASM) instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c1234567890abcdef1234567890abcdef
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The services to associate with the swimlane group. The value must be a JSON array. The format for a single service is `$ClusterName/$ClusterID/$Namespace/$ServiceName`.
   * 
   * This parameter is required.
   * 
   * @example
   * [\"sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mocka\",\"sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockb\",\"sh01/c089443ea9e50403fa4f0a6237d11e0a9/default/mockc\"]
   */
  servicesList?: string;
  /**
   * @remarks
   * The request header for passing through requests in a loose-mode swimlane group. This parameter is required if IsPermissive is set to true.
   * 
   * @example
   * my-request-id
   */
  traceHeader?: string;
  static names(): { [key: string]: string } {
    return {
      groupName: 'GroupName',
      ingressGatewayName: 'IngressGatewayName',
      ingressGatewayNamespace: 'IngressGatewayNamespace',
      ingressType: 'IngressType',
      isPermissive: 'IsPermissive',
      routeHeader: 'RouteHeader',
      serviceMeshId: 'ServiceMeshId',
      servicesList: 'ServicesList',
      traceHeader: 'TraceHeader',
    };
  }

  static types(): { [key: string]: any } {
    return {
      groupName: 'string',
      ingressGatewayName: 'string',
      ingressGatewayNamespace: 'string',
      ingressType: 'string',
      isPermissive: 'boolean',
      routeHeader: 'string',
      serviceMeshId: 'string',
      servicesList: 'string',
      traceHeader: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

