// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { TrafficPolicy } from "./TrafficPolicy";


export class GatewayService extends $dara.Model {
  /**
   * @remarks
   * The service policy.
   */
  gatewayTrafficPolicy?: TrafficPolicy;
  /**
   * @remarks
   * The gateway instance ID.
   * 
   * @example
   * gw-913a49bab6c5461187a3305fb8da****
   */
  gatewayUniqueId?: string;
  /**
   * @remarks
   * The group to which the service belongs.
   * 
   * @example
   * DEFAULT_GROUP
   */
  groupName?: string;
  /**
   * @remarks
   * The service ID.
   * 
   * @example
   * 1
   */
  id?: number;
  /**
   * @remarks
   * The service address information when the service source is DNS or a static address.
   * 
   * @example
   * [\"192.168.0.xxx:80\"]
   */
  metaInfo?: string;
  /**
   * @remarks
   * The service name.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * The namespace to which the service belongs.
   * 
   * @example
   * public
   */
  namespace?: string;
  /**
   * @remarks
   * The service source.
   * 
   * @example
   * MSE
   */
  sourceType?: string;
  static names(): { [key: string]: string } {
    return {
      gatewayTrafficPolicy: 'GatewayTrafficPolicy',
      gatewayUniqueId: 'GatewayUniqueId',
      groupName: 'GroupName',
      id: 'Id',
      metaInfo: 'MetaInfo',
      name: 'Name',
      namespace: 'Namespace',
      sourceType: 'SourceType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      gatewayTrafficPolicy: TrafficPolicy,
      gatewayUniqueId: 'string',
      groupName: 'string',
      id: 'number',
      metaInfo: 'string',
      name: 'string',
      namespace: 'string',
      sourceType: 'string',
    };
  }

  validate() {
    if(this.gatewayTrafficPolicy && typeof (this.gatewayTrafficPolicy as any).validate === 'function') {
      (this.gatewayTrafficPolicy as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

