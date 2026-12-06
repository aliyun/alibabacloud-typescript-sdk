// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeOriginal extends $dara.Model {
  /**
   * @remarks
   * The temporary download URL used to access the original document.
   * 
   * @example
   * https://example.com/download/example.pdf
   */
  downloadUrl?: string;
  /**
   * @remarks
   * The expiration time of the temporary link, represented as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795659000000
   */
  expiresAt?: number;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
      expiresAt: 'ExpiresAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
      expiresAt: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

