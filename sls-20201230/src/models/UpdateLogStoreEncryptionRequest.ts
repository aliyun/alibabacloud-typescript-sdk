// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateLogStoreEncryptionRequestUserCmkInfo extends $dara.Model {
  /**
   * @remarks
   * The ID of the CMK for BYOK. You can create a CMK in KMS. The region of the CMK must be the same as the endpoint of Simple Log Service.
   * 
   * @example
   * f5136b95-2420-ab31-xxxxxxxxx
   */
  keyId?: string;
  /**
   * @remarks
   * The region ID. Example: cn-hangzhou.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The ARN of the RAM role. Format: acs:ram::12344***:role/xxxxx. To use BYOK encryption, you must create a RAM role and grant the AliyunKMSReadOnlyAccess and AliyunKMSCryptoUserAccess permissions to the role. You must also grant the PassRole permission on the RAM role to the API caller.
   * 
   * @example
   * acs:ram::12344***:role/xxxxx
   */
  roleArn?: string;
  static names(): { [key: string]: string } {
    return {
      keyId: 'keyId',
      regionId: 'regionId',
      roleArn: 'roleArn',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyId: 'string',
      regionId: 'string',
      roleArn: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateLogStoreEncryptionRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to enable log encryption.
   * After the encryption configuration is updated, subsequent update requests only allow you to change whether log encryption is enabled. You cannot modify the encryptType and userCmkInfo parameters.
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  enable?: boolean;
  /**
   * @remarks
   * The encryption algorithm type. Valid values: default, m4, sm4_ecb, sm4_cbc, sm4_gcm, aes_ecb, aes_cbc, aes_cfb, aes_ofb, and aes_gcm.
   * 
   * @example
   * default
   */
  encryptType?: string;
  /**
   * @remarks
   * Optional. Specify this parameter when you use Bring Your Own Key (BYOK) for encryption. You do not need to specify this parameter when you use the service key provided by Simple Log Service for encryption.
   */
  userCmkInfo?: UpdateLogStoreEncryptionRequestUserCmkInfo;
  static names(): { [key: string]: string } {
    return {
      enable: 'enable',
      encryptType: 'encryptType',
      userCmkInfo: 'userCmkInfo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'boolean',
      encryptType: 'string',
      userCmkInfo: UpdateLogStoreEncryptionRequestUserCmkInfo,
    };
  }

  validate() {
    if(this.userCmkInfo && typeof (this.userCmkInfo as any).validate === 'function') {
      (this.userCmkInfo as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

