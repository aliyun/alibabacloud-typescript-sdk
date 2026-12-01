// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateIstioInjectionConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The data plane mode of the namespace. This parameter is valid only if Ambient Mesh mode is enabled for the Service Mesh instance. Valid values:
   * 
   * - ambient: Sets the data plane mode of the namespace to ambient.
   * 
   * - sidecar: Sets the data plane mode of the namespace to sidecar.
   * 
   * @example
   * ambient
   */
  dataPlaneMode?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic injection.
   * 
   * @example
   * true
   */
  enableIstioInjection?: boolean;
  /**
   * @remarks
   * Specifies whether to enable SidecarSet injection.
   * 
   * @example
   * false
   */
  enableSidecarSetInjection?: boolean;
  /**
   * @remarks
   * The injection version for the namespace. This parameter is valid only during a canary upgrade of the service mesh. If you specify IstioRev, do not specify EnableIstioInjection or EnableSidecarSetInjection.
   * 
   * @example
   * canary
   */
  istioRev?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * This parameter is required.
   * 
   * @example
   * default
   */
  namespace?: string;
  /**
   * @remarks
   * The service mesh ID.
   * 
   * This parameter is required.
   * 
   * @example
   * ce2cdbb9d013f447180cf5ca8bb******
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      dataPlaneMode: 'DataPlaneMode',
      enableIstioInjection: 'EnableIstioInjection',
      enableSidecarSetInjection: 'EnableSidecarSetInjection',
      istioRev: 'IstioRev',
      namespace: 'Namespace',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dataPlaneMode: 'string',
      enableIstioInjection: 'boolean',
      enableSidecarSetInjection: 'boolean',
      istioRev: 'string',
      namespace: 'string',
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

