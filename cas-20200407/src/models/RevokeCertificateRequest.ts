// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RevokeCertificateRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the certificate to be revoked.
   * 
   * @example
   * 51001
   */
  certificateId?: number;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the request. Valid values:
   * - **true**: Performs a dry run without reserving resources. The system checks whether all required parameters are specified, validates the request format, and checks business limits. If the check fails, the corresponding error is returned. If the check passes, the `DryRunOperation` error code is returned.
   * - **false** (default): Sends a regular request. If the check passes, an HTTP 2xx status code is returned and the operation is performed.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The instance ID. This parameter only accepts V2.0 subscription certificate instances (certificates purchased from CAs such as DigiCert or GeoTrust, with the InstanceId format cas-cn-*). Uploaded certificates (cas-upload-*) are not supported.
   * 
   * This parameter is required.
   * 
   * @example
   * cas-cn-68n1mm16****
   */
  instanceId?: string;
  static names(): { [key: string]: string } {
    return {
      certificateId: 'CertificateId',
      dryRun: 'DryRun',
      instanceId: 'InstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certificateId: 'number',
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

