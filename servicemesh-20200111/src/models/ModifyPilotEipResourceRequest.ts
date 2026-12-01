// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyPilotEipResourceRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Elastic IP Address (EIP) instance.
   * 
   * @example
   * eip-hp36jpqq5eged********
   */
  eipId?: string;
  /**
   * @remarks
   * The type of pilot to which the EIP is attached. Valid values:
   * 
   * - `true`: The EIP is attached to a canary pilot. This value is valid only during a canary release.
   * 
   * - `false`: The EIP is attached to a stable pilot.
   * 
   * @example
   * false
   */
  isCanary?: boolean;
  /**
   * @remarks
   * The operation to perform. Valid values:
   * 
   * - `UnBindEip`: Detach an EIP.
   * 
   * - `BindEip`: Attach an EIP.
   * 
   * @example
   * BindEip
   */
  operation?: string;
  /**
   * @remarks
   * The Service Mesh instance ID.
   * 
   * @example
   * c1f5a67154bec40629c2698ec********
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      eipId: 'EipId',
      isCanary: 'IsCanary',
      operation: 'Operation',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eipId: 'string',
      isCanary: 'boolean',
      operation: 'string',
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

