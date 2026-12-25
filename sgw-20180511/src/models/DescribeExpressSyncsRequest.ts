// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeExpressSyncsRequest extends $dara.Model {
  /**
   * @remarks
   * The name of the bucket. If this parameter is not specified, all express synchronization groups under the user are queried by default.
   * 
   * @example
   * sgw****
   */
  bucketName?: string;
  /**
   * @remarks
   * The subdirectory of the bucket. If this parameter is not specified, the express synchronization groups of the bucket are queried. If an empty string is passed, the express synchronization groups in the root directory of the bucket are queried by default.
   * > Scenarios where the bucket name is empty and only the bucket subdirectory is queried are not supported.
   * 
   * @example
   * test****
   */
  bucketPrefix?: string;
  securityToken?: string;
  static names(): { [key: string]: string } {
    return {
      bucketName: 'BucketName',
      bucketPrefix: 'BucketPrefix',
      securityToken: 'SecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bucketName: 'string',
      bucketPrefix: 'string',
      securityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

