// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUserOssPathResponseBody extends $dara.Model {
  /**
   * @remarks
   * The OSS path associated with the current user by Elastic Desktop Service.
   * 
   * @example
   * oss://example-bucket
   */
  ossPath?: string;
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
      ossPath: 'OssPath',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      ossPath: 'string',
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

