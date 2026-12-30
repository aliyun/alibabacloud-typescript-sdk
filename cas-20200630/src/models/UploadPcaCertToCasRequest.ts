// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UploadPcaCertToCasRequest extends $dara.Model {
  /**
   * @remarks
   * The primary key identity list to be synchronized to Certificate Service. Separate multiple IDs with commas (,).
   * 
   * Prerequisites: The values of Ids must be obtained by calling the ListClientCertificate operation. Use the Id field (integer/int64, the primary key ID of the certificate) in the CertificateList parameter of the response.
   * 
   * This parameter is required.
   * 
   * @example
   * 59425,59426
   */
  ids?: string;
  static names(): { [key: string]: string } {
    return {
      ids: 'Ids',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ids: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

