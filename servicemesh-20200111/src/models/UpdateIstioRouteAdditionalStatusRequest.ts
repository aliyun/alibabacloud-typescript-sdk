// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIstioRouteAdditionalStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the route.
   * 
   * @example
   * demo route
   */
  description?: string;
  /**
   * @remarks
   * The name of the ASM gateway.
   * 
   * @example
   * ingressgateway
   */
  istioGatewayName?: string;
  /**
   * @remarks
   * The route priority. This is an integer. A smaller value indicates a higher priority.
   * 
   * @example
   * 0
   */
  priority?: number;
  /**
   * @remarks
   * The name of the route.
   * 
   * @example
   * http-test
   */
  routeName?: string;
  /**
   * @remarks
   * The ID of the Service Mesh (ASM) instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8fe10d****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The status of the route. A value of 0 indicates that the route is published. A value of 1 indicates that the route is unpublished. A value of 2 indicates that a fault occurred when the route was created or updated.
   * 
   * @example
   * 0
   */
  status?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      istioGatewayName: 'IstioGatewayName',
      priority: 'Priority',
      routeName: 'RouteName',
      serviceMeshId: 'ServiceMeshId',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      istioGatewayName: 'string',
      priority: 'number',
      routeName: 'string',
      serviceMeshId: 'string',
      status: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

