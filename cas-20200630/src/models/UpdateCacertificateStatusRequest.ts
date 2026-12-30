// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCACertificateStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request.
   * 
   * You can use the client to generate the value, but you must ensure that it is unique among different requests. The client token can contain only ASCII characters.
   * 
   * > If you do not specify this parameter, the system automatically uses the **RequestId** of the API request as the **ClientToken**. The **RequestId** of each API request is unique.
   * 
   * @example
   * 3838B684-3075-582B-9A45-8C99104029DF
   */
  clientToken?: string;
  /**
   * @remarks
   * The unique identifier of the CA certificate whose status you want to change.
   * 
   * > You can call [DescribeCACertificateList](https://help.aliyun.com/document_detail/465957.html) to query the unique identifiers of all CA certificates.
   * 
   * This parameter is required.
   * 
   * @example
   * 160ae6bb538d538c70c01f81dcf2****
   */
  identifier?: string;
  /**
   * @remarks
   * The operation to perform on the CA certificate. Set the value to **REVOKE**, which indicates that the CA certificate is revoked and the status of the CA certificate is changed to **REVOKE**.
   * 
   * > This operation is supported only when the current status of the CA certificate is **ISSUE**. You can call [DescribeCACertificate](https://help.aliyun.com/document_detail/465954.html) to query the current status of the CA certificate.
   * 
   * @example
   * REVOKE
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'ClientToken',
      identifier: 'Identifier',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      identifier: 'string',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

