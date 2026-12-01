// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteIstioGatewayDomainsRequest extends $dara.Model {
  /**
   * @remarks
   * One or more hosts exposed by the gateway. Separate multiple hosts with commas (,).
   * 
   * @example
   * example.com,demo.com
   */
  hosts?: string;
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
   * The maximum number of gateway resources to query.
   * 
   * @example
   * 10
   */
  limit?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * The port name.
   * 
   * @example
   * https
   */
  portName?: string;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * c08ba3fd1e6484b0f8cc1ad8fe10d****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      hosts: 'Hosts',
      istioGatewayName: 'IstioGatewayName',
      limit: 'Limit',
      namespace: 'Namespace',
      portName: 'PortName',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hosts: 'string',
      istioGatewayName: 'string',
      limit: 'string',
      namespace: 'string',
      portName: 'string',
      serviceMeshId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

