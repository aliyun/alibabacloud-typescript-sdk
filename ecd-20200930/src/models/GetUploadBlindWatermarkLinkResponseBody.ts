// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetUploadBlindWatermarkLinkResponseBody extends $dara.Model {
  /**
   * @remarks
   * The signed Object Storage Service (OSS) URL used to upload the file.
   * 
   * @example
   * https://examplebucket.oss-cn-hangzhou.aliyuncs.com/watermark-demo.png?OSSAccessKeyId=LTAI****&Expires=1893456000&Signature=****
   */
  ossSignedUrl?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * A87DBB05-653A-5E4B-B72B-5F4A1E07****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      ossSignedUrl: 'OssSignedUrl',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ossSignedUrl: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

