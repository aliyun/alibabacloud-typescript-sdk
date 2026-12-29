// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CancelPendingCertificateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. Valid values:
   * 
   * - **true**: performs a dry run without creating an application load balancing instance. The system checks whether required parameters are specified, and validates the request format and business limits. If the request fails the dry run, the corresponding error is returned. If the request passes the dry run, the `DryRunOperation` error code is returned.
   * 
   * - **false** (default): sends a normal request. If the request passes the check, an HTTP 2xx status code is returned and the operation is directly performed.
   * 
   * @example
   * False
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The ID of the instance.
   * 
   * This parameter is required.
   * 
   * @example
   * cas_dv-cn-rp643r82d0i1
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      instanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

