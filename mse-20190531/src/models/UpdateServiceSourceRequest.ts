// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateServiceSourceRequestIngressOptionsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable Ingress.
   * 
   * @example
   * true
   */
  enableIngress?: boolean;
  /**
   * @remarks
   * Specifies whether to update the Ingress status.
   * 
   * @example
   * true
   */
  enableStatus?: boolean;
  /**
   * @remarks
   * The Ingress class for the listener.
   * 
   * @example
   * com.test.xxx
   */
  ingressClass?: string;
  /**
   * @remarks
   * The target namespace to watch.
   * 
   * @example
   * default
   */
  watchNamespace?: string;
  static names(): { [key: string]: string } {
    return {
      enableIngress: 'EnableIngress',
      enableStatus: 'EnableStatus',
      ingressClass: 'IngressClass',
      watchNamespace: 'WatchNamespace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enableIngress: 'boolean',
      enableStatus: 'boolean',
      ingressClass: 'string',
      watchNamespace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateServiceSourceRequest extends $dara.Model {
  /**
   * @remarks
   * The language of the returned information. Valid values:
   * - zh: Chinese.
   * - en: English.
   * 
   * @example
   * zh
   */
  acceptLanguage?: string;
  /**
   * @remarks
   * The address.
   * 
   * @example
   * c9ad2a0717032427e920754e25b49e3b5
   */
  address?: string;
  /**
   * @remarks
   * The gateway ID.
   * 
   * @example
   * 429
   */
  gatewayId?: number;
  /**
   * @remarks
   * The unique ID of the gateway. Note: This parameter is actually required.
   * 
   * @example
   * gw-cdd1bb9bfb8341e9805f931a3ba1f4c6
   */
  gatewayUniqueId?: string;
  /**
   * @remarks
   * The service source ID.
   * 
   * @example
   * 63
   */
  id?: number;
  /**
   * @remarks
   * The Ingress configurations.
   */
  ingressOptionsRequest?: UpdateServiceSourceRequestIngressOptionsRequest;
  /**
   * @remarks
   * The name.
   * 
   * @example
   * istio
   */
  name?: string;
  /**
   * @remarks
   * The array of service root paths.
   */
  pathList?: string[];
  /**
   * @remarks
   * The source. Valid values:
   * - K8s: container service.
   * - MSE: Nacos.
   * Note: This parameter is actually required.
   * 
   * @example
   * K8s
   */
  source?: string;
  /**
   * @remarks
   * The type. Valid values:
   * - K8s: container service.
   * - NACOS: Nacos.
   * Note: This parameter is not used in the current version. Use the Source parameter to specify the service source type.
   * 
   * @example
   * K8s
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      acceptLanguage: 'AcceptLanguage',
      address: 'Address',
      gatewayId: 'GatewayId',
      gatewayUniqueId: 'GatewayUniqueId',
      id: 'Id',
      ingressOptionsRequest: 'IngressOptionsRequest',
      name: 'Name',
      pathList: 'PathList',
      source: 'Source',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      acceptLanguage: 'string',
      address: 'string',
      gatewayId: 'number',
      gatewayUniqueId: 'string',
      id: 'number',
      ingressOptionsRequest: UpdateServiceSourceRequestIngressOptionsRequest,
      name: 'string',
      pathList: { 'type': 'array', 'itemType': 'string' },
      source: 'string',
      type: 'string',
    };
  }

  validate() {
    if(this.ingressOptionsRequest && typeof (this.ingressOptionsRequest as any).validate === 'function') {
      (this.ingressOptionsRequest as any).validate();
    }
    if(Array.isArray(this.pathList)) {
      $dara.Model.validateArray(this.pathList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

