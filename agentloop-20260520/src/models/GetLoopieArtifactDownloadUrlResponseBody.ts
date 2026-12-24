// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoopieArtifactDownloadUrlResponseBody extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the download URL. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1796115900
   */
  expire?: number;
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @remarks
   * The signed temporary download URL. Use the URL within its validity period and keep it secure to prevent leakage.
   * 
   * @example
   * https://example-bucket.oss-cn-beijing.aliyuncs.com/threads/thread-abc123/report.md?Expires=1796115900&Signature=****
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      expire: 'expire',
      requestId: 'requestId',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expire: 'number',
      requestId: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

