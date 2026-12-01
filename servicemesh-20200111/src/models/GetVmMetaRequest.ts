// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetVmMetaRequest extends $dara.Model {
  /**
   * @remarks
   * The namespace. This parameter takes effect only when both the namespace and the service account are specified. Otherwise, it is ignored.
   * 
   * @example
   * hello
   */
  namespace?: string;
  /**
   * @remarks
   * The service account. This parameter takes effect only when both the namespace and the service account are specified. Otherwise, it is ignored.
   * 
   * @example
   * http-sa
   */
  serviceAccount?: string;
  /**
   * @remarks
   * The ID of the Service Mesh (ASM) instance.
   * 
   * This parameter is required.
   * 
   * @example
   * ce51a7de4a5144db88a864ed91****
   */
  serviceMeshId?: string;
  /**
   * @remarks
   * The trust domain. If both the namespace and the service account are specified, the default value is cluster.local. Otherwise, this parameter is ignored.
   * 
   * @example
   * cluster.local
   */
  trustDomain?: string;
  static names(): { [key: string]: string } {
    return {
      namespace: 'Namespace',
      serviceAccount: 'ServiceAccount',
      serviceMeshId: 'ServiceMeshId',
      trustDomain: 'TrustDomain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      namespace: 'string',
      serviceAccount: 'string',
      serviceMeshId: 'string',
      trustDomain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

