// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteUserCertificateRequest extends $dara.Model {
  /**
   * @remarks
   * The certificate ID.
   * > You can call the [ListUserCertificateOrder](https://help.aliyun.com/document_detail/455804.html) operation to obtain the ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 7562353
   */
  certId?: number;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The value can contain a maximum of 64 ASCII characters and cannot contain non-ASCII characters.
   * 
   * @example
   * delete-cert-20261110-a5d8e3f1
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a dry run on the deletion request, including checks on permissions and instance status. Valid values:
   * 
   * - **false** (default): Sends a normal request. If the request passes the check, the transit router instance is directly deleted.
   * - **true**: Sends a dry run request. Only the check is performed, and the transit router instance is not deleted. Check items include whether required parameters are specified and the request format. If the check fails, the corresponding error is returned. If the check succeeds, the `DryRunOperation` error code is returned.
   * 
   * @example
   * False
   */
  dryRun?: boolean;
  static names(): { [key: string]: string } {
    return {
      certId: 'CertId',
      clientToken: 'ClientToken',
      dryRun: 'DryRun',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certId: 'number',
      clientToken: 'string',
      dryRun: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

