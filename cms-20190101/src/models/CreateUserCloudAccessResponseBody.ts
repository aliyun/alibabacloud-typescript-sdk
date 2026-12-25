// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserCloudAccessResponseBodyData extends $dara.Model {
  /**
   * @example
   * AWS 业务监控接入
   */
  cloudAccessDesc?: string;
  /**
   * @example
   * uoo5ql3lmh1hnbditdlpsl3026
   */
  cloudAccessId?: string;
  /**
   * @example
   * AKI***LE
   */
  cloudAccessKeyIdDigest?: string;
  /**
   * @example
   * wJa***EY
   */
  cloudAccessSecretDigest?: string;
  /**
   * @example
   * aws
   */
  cloudType?: string;
  /**
   * @example
   * 123456
   */
  cloudUserId?: string;
  /**
   * @example
   * cn-hangzhou
   */
  kmsKeyRegion?: string;
  /**
   * @example
   * d20***fe930
   */
  kmsMainKeyId?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccessDesc: 'CloudAccessDesc',
      cloudAccessId: 'CloudAccessId',
      cloudAccessKeyIdDigest: 'CloudAccessKeyIdDigest',
      cloudAccessSecretDigest: 'CloudAccessSecretDigest',
      cloudType: 'CloudType',
      cloudUserId: 'CloudUserId',
      kmsKeyRegion: 'KmsKeyRegion',
      kmsMainKeyId: 'KmsMainKeyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccessDesc: 'string',
      cloudAccessId: 'string',
      cloudAccessKeyIdDigest: 'string',
      cloudAccessSecretDigest: 'string',
      cloudType: 'string',
      cloudUserId: 'string',
      kmsKeyRegion: 'string',
      kmsMainKeyId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateUserCloudAccessResponseBody extends $dara.Model {
  /**
   * @example
   * 200
   */
  code?: string;
  data?: CreateUserCloudAccessResponseBodyData;
  /**
   * @example
   * success
   */
  message?: string;
  /**
   * @example
   * f12ab3e8-76a9-4f2b-8c10-2d31ae479006
   */
  requestId?: string;
  /**
   * @example
   * true
   */
  success?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateUserCloudAccessResponseBodyData,
      message: 'string',
      requestId: 'string',
      success: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

