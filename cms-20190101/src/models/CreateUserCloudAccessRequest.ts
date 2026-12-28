// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserCloudAccessRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the third-party cloud access record. The description must not contain an AccessKey ID or AccessKey Secret.
   * 
   * @example
   * AWS business monitoring access
   */
  cloudAccessDesc?: string;
  /**
   * @remarks
   * The AccessKey ID issued by the third-party cloud, paired with CloudAccessSecret.
   * 
   * This parameter is required.
   * 
   * @example
   * AKIAIOSFODNN****MPLE
   */
  cloudAccessKey?: string;
  /**
   * @remarks
   * The AccessKey Secret of the third-party cloud, paired with CloudAccessKey.
   * 
   * This parameter is required.
   * 
   * @example
   * wJalrXUtnFEMI/K7MD****bPxRfiCYEXAMPLEKEY
   */
  cloudAccessSecret?: string;
  /**
   * @remarks
   * The identifier of the third-party cloud vendor. `aws` indicates Amazon Web Services.
   * 
   * This parameter is required.
   * 
   * @example
   * aws
   */
  cloudType?: string;
  /**
   * @remarks
   * The identifier of the third-party cloud user, used to distinguish different access identities.
   * 
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  cloudUserId?: string;
  /**
   * @remarks
   * The region ID of the Alibaba Cloud KMS master key. The CloudMonitor monitoring service invokes KMS in this region to generate a data key (DK).
   * 
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  kmsKeyRegion?: string;
  /**
   * @remarks
   * The key ID of the Alibaba Cloud KMS master key used to protect the data key (DK). The data key (DK) is used to encrypt the third-party cloud access keys.
   * 
   * @example
   * d2083c5a-4b76-4a9e-****-8a21f26fe930
   */
  kmsMainKeyId?: string;
  static names(): { [key: string]: string } {
    return {
      cloudAccessDesc: 'CloudAccessDesc',
      cloudAccessKey: 'CloudAccessKey',
      cloudAccessSecret: 'CloudAccessSecret',
      cloudType: 'CloudType',
      cloudUserId: 'CloudUserId',
      kmsKeyRegion: 'KmsKeyRegion',
      kmsMainKeyId: 'KmsMainKeyId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cloudAccessDesc: 'string',
      cloudAccessKey: 'string',
      cloudAccessSecret: 'string',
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

