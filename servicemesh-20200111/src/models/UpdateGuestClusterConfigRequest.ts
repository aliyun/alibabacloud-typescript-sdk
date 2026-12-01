// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateGuestClusterConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the Kubernetes cluster.
   * 
   * @example
   * c42186268a27f475c975e5667bb66****
   */
  guestClusterId?: string;
  /**
   * @remarks
   * Specifies whether to enable SMC-R optimization. This feature improves cross-node communication performance and requires Alibaba Cloud Linux 3 and elastic Remote Direct Memory Access (eRDMA) network devices.
   * 
   * @example
   * false
   */
  SMCEnabled?: boolean;
  /**
   * @remarks
   * The ID of the Service Mesh instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cb8963379255149cb98c8686f274x****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      guestClusterId: 'GuestClusterId',
      SMCEnabled: 'SMCEnabled',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      guestClusterId: 'string',
      SMCEnabled: 'boolean',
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

