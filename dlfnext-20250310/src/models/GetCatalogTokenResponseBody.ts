// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCatalogTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the temporary access credentials.
   * 
   * @example
   * 1749160909000
   */
  expiresAtMillis?: number;
  /**
   * @remarks
   * The temporary access credentials for the data catalog.
   * 
   * @example
   * {
   *   "fs.oss.accessKeyId": "STS.EXAMPLE_AK_ID",
   *   "fs.oss.accessKeySecret": "EXAMPLE_AK_SECRET",
   *   "fs.oss.securityToken": "EXAMPLE_STS_TOKEN",
   *   "fs.oss.endpoint": "oss-cn-hangzhou-internal.aliyuncs.com",
   *   "fs.oss.bucket.name": "example-bucket"
   * }
   */
  token?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      expiresAtMillis: 'expiresAtMillis',
      token: 'token',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiresAtMillis: 'number',
      token: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.token) {
      $dara.Model.validateMap(this.token);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

