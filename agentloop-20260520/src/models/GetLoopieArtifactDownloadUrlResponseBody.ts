// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetLoopieArtifactDownloadUrlResponseBody extends $dara.Model {
  /**
   * @example
   * 1796115900
   */
  expire?: number;
  /**
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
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

