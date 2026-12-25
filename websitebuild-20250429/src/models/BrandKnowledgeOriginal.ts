// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class BrandKnowledgeOriginal extends $dara.Model {
  /**
   * @example
   * https://example.com/download/example.pdf
   */
  downloadUrl?: string;
  /**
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

