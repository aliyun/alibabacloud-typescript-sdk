// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadUserCertificateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The certificate ID.
   * 
   * @example
   * 12345
   */
  certId?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * BDB81BA2-E1F5-4D08-A2DD-4BE2BF44C90E
   */
  requestId?: string;
  /**
   * @remarks
   * The instance ID of the certificate to be operated on.
   * 
   * @example
   * cas-upload-xki1d0
   */
  resourceId?: string;
  /**
   * @remarks
   * The primary key of the upload instance.
   * 
   * @example
   * 888
   */
  uploadInstanceId?: number;
  /**
   * @remarks
   * The identifier of the upload instance.
   * 
   * @example
   * cas-upload-566ecc695fe349829e29
   */
  uploadInstanceInstanceId?: string;
  static names(): { [key: string]: string } {
    return {
      certId: 'CertId',
      requestId: 'RequestId',
      resourceId: 'ResourceId',
      uploadInstanceId: 'UploadInstanceId',
      uploadInstanceInstanceId: 'UploadInstanceInstanceId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      certId: 'number',
      requestId: 'string',
      resourceId: 'string',
      uploadInstanceId: 'number',
      uploadInstanceInstanceId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

