// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateIstioGatewayDomainsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the secret that contains the Transport Layer Security (TLS) certificate and the certificate authority (CA) certificate.
   * 
   * @example
   * bookinfo-secret
   */
  credential?: string;
  /**
   * @remarks
   * Specifies whether to enforce TLS encryption for connections. Valid values:
   * 
   * - `true`: Enforces TLS encryption for connections.
   * 
   * - `false`: Does not enforce TLS encryption for connections.
   * 
   * @example
   * true
   */
  forceHttps?: boolean;
  /**
   * @remarks
   * One or more hosts exposed by the gateway. Separate multiple hosts with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * example.com,demo.com
   */
  hosts?: string;
  /**
   * @remarks
   * The name of the ASM gateway.
   * 
   * This parameter is required.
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
   * The port number provided by the gateway.
   * 
   * This parameter is required.
   * 
   * @example
   * 443
   */
  number?: number;
  /**
   * @remarks
   * The name of the port.
   * 
   * This parameter is required.
   * 
   * @example
   * http-demo
   */
  portName?: string;
  /**
   * @remarks
   * The protocol. Valid values: `HTTP`, `HTTPS`, `GRPC`, `HTTP2`, `MONGO`, `TCP`, and `TLS`.
   * 
   * This parameter is required.
   * 
   * @example
   * HTTPS
   */
  protocol?: string;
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
  static names(): { [key: string]: string } {
    return {
      credential: 'Credential',
      forceHttps: 'ForceHttps',
      hosts: 'Hosts',
      istioGatewayName: 'IstioGatewayName',
      limit: 'Limit',
      namespace: 'Namespace',
      number: 'Number',
      portName: 'PortName',
      protocol: 'Protocol',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credential: 'string',
      forceHttps: 'boolean',
      hosts: 'string',
      istioGatewayName: 'string',
      limit: 'string',
      namespace: 'string',
      number: 'number',
      portName: 'string',
      protocol: 'string',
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

