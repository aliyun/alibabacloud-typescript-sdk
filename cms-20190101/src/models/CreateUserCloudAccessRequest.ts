// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateUserCloudAccessRequest extends $dara.Model {
  /**
   * @example
   * AWS 业务监控接入
   */
  cloudAccessDesc?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * AKIAIOSFODNN****MPLE
   */
  cloudAccessKey?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * wJalrXUtnFEMI/K7MD****bPxRfiCYEXAMPLEKEY
   */
  cloudAccessSecret?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * aws
   */
  cloudType?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * 123456
   */
  cloudUserId?: string;
  /**
   * @remarks
   * This parameter is required.
   * 
   * @example
   * cn-hangzhou
   */
  kmsKeyRegion?: string;
  /**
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

