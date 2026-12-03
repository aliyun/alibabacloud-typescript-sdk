// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSiteOriginClientCertificateRequest extends $dara.Model {
  /**
   * @remarks
   * The certificate ID. You can call the UploadSiteOriginClientCertificate operation to upload an origin client certificate and obtain the ID from the response.
   * 
   * This parameter is required.
   * 
   * @example
   * babaabcd****
   */
  id?: string;
  /**
   * @remarks
   * The site ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456789****
   */
  siteId?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      siteId: 'SiteId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'string',
      siteId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

