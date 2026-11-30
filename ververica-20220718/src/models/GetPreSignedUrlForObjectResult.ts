// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetPreSignedUrlForObjectResult extends $dara.Model {
  /**
   * @remarks
   * The JAR storage path.
   * 
   * @example
   * oss://bucket/udfCollection.jar
   */
  jarUrl?: string;
  /**
   * @remarks
   * The presigned URL.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com/example.jar?OSSAccessKeyId=LTAI5tDemo****Key1234&Expires=1794225600&Signature=demo****signature
   */
  preSignedUrl?: string;
  static names(): { [key: string]: string } {
    return {
      jarUrl: 'jarUrl',
      preSignedUrl: 'preSignedUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      jarUrl: 'string',
      preSignedUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

