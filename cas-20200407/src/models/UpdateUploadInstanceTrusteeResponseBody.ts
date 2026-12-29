// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateUploadInstanceTrusteeResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the certificate.
   * 
   * @example
   * 121345
   */
  id?: number;
  /**
   * @remarks
   * The ID of the external subordinate CA instance to be enabled.
   * 
   * @example
   * cas-ivauto-hqito6
   */
  instanceId?: string;
  /**
   * @remarks
   * The custom certificate name. The name can be up to 128 characters in length and can contain all types of characters, including letters, digits, and underscores.
   * > Certificate names must be unique within the same account.
   * 
   * @example
   * cert_name
   */
  name?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 5890029B-938A-589E-98B9-3DEC7BA7C400
   */
  requestId?: string;
  /**
   * @remarks
   * The operation performed on the CA certificate. The value is fixed as **REVOKE**, which indicates that the CA certificate is revoked and its status is changed to **REVOKE**.
   * 
   * > This operation is supported only when the current status of the CA certificate is **ISSUE**. You can call the [DescribeCACertificate](https://help.aliyun.com/document_detail/465954.html) operation to query the current status of the CA certificate.
   * 
   * @example
   * ISSUE
   */
  status?: string;
  /**
   * @remarks
   * Specifies whether hosting is enabled. Valid values:
   * 
   * - 1: Yes.
   * - 0: No.
   * 
   * @example
   * 1
   */
  trusteeFlag?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      instanceId: 'InstanceId',
      name: 'Name',
      requestId: 'RequestId',
      status: 'Status',
      trusteeFlag: 'TrusteeFlag',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
      instanceId: 'string',
      name: 'string',
      requestId: 'string',
      status: 'string',
      trusteeFlag: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

