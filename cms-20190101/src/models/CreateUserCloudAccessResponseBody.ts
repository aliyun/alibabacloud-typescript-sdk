// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserCloudAccessResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The description provided when the access record was created.
   * 
   * @example
   * AWS business monitoring access
   */
  cloudAccessDesc?: string;
  /**
   * @remarks
   * The ID assigned by CloudMonitor to the new access record.
   * 
   * @example
   * uoo5ql3lmh1hnbditdlpsl3026
   */
  cloudAccessId?: string;
  /**
   * @remarks
   * The desensitized display value of the third-party cloud AccessKey ID.
   * 
   * @example
   * AKI***LE
   */
  cloudAccessKeyIdDigest?: string;
  /**
   * @remarks
   * The desensitized display value of the third-party cloud AccessKey Secret.
   * 
   * @example
   * wJa***EY
   */
  cloudAccessSecretDigest?: string;
  /**
   * @remarks
   * The identifier of the third-party cloud vendor specified when the access record was created.
   * 
   * @example
   * aws
   */
  cloudType?: string;
  /**
   * @remarks
   * The identifier of the third-party cloud user corresponding to this access record.
   * 
   * @example
   * 123456
   */
  cloudUserId?: string;
  /**
   * @remarks
   * The region ID of the Alibaba Cloud KMS master key used when the access record was created.
   * 
   * @example
   * cn-hangzhou
   */
  kmsKeyRegion?: string;
  /**
   * @remarks
   * The desensitized value of the Alibaba Cloud KMS master key ID used when the access record was created.
   * 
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
   * @remarks
   * The business status code for this call. `200` indicates that the call succeeded.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The third-party cloud access record returned after a successful call.
   */
  data?: CreateUserCloudAccessResponseBodyData;
  /**
   * @remarks
   * The result message for this call. `success` is returned if the call succeeds.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * f12ab3e8-76a9-4f2b-8c10-2d31ae479006
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call succeeded. `true` indicates success, and `false` indicates failure.
   * 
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

