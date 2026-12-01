// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeServiceMeshAdditionalStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The check mode of the service mesh. Valid values:
   * 
   * - `normal`: Checks the status of only the API Server load balancing, Pilot load balancing, audit logs, and Logtail installation on the data plane.
   * 
   * - full: Checks the items in `normal` mode and the status of control plane logs, access logs, the service mesh security group, and the API Server EIP.
   * 
   * @example
   * full
   */
  checkMode?: string;
  /**
   * @remarks
   * The ID of the ASM instance.
   * 
   * This parameter is required.
   * 
   * @example
   * ca04bc38979214bf2882be79d39b4****
   */
  serviceMeshId?: string;
  static names(): { [key: string]: string } {
    return {
      checkMode: 'CheckMode',
      serviceMeshId: 'ServiceMeshId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      checkMode: 'string',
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

