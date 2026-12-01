// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeCrTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The Istio version that the service mesh uses.
   * 
   * This parameter is required.
   * 
   * @example
   * v1.18.0.160-gcc1f41cd-aliyun
   */
  istioVersion?: string;
  /**
   * @remarks
   * The type of Istio resource for which you want to obtain common templates. Valid values:
   * 
   * - AuthorizationPolicy
   * 
   * - RequestAuthentication
   * 
   * - PeerAuthentication
   * 
   * - WorkloadGroup
   * 
   * - WorkloadEntry
   * 
   * - Sidecar
   * 
   * - EnvoyFilter
   * 
   * - ServiceEntry
   * 
   * - Gateway
   * 
   * - DestinationRule
   * 
   * - VirtualService
   * 
   * This parameter is required.
   * 
   * @example
   * VirtualService
   */
  kind?: string;
  static names(): { [key: string]: string } {
    return {
      istioVersion: 'IstioVersion',
      kind: 'Kind',
    };
  }

  static types(): { [key: string]: any } {
    return {
      istioVersion: 'string',
      kind: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

