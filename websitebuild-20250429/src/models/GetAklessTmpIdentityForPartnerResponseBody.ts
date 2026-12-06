// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAklessTmpIdentityForPartnerResponseBodyDataCredentials extends $dara.Model {
  /**
   * @remarks
   * The ciphertext of the temporary AccessKey ID. Decode it by using standard Base64, take the first 16 bytes as the initialization vector, and decrypt the remaining bytes by using AES/CBC/PKCS5Padding.
   * 
   * @example
   * AQEBAQEBAQEBAQEBAQEBATGaJNzEdbS0zT+Sgseto+jKej8wWgHwzjOczWVj8AGR
   */
  encryptedAccessKeyId?: string;
  /**
   * @remarks
   * The ciphertext of the temporary AccessKey secret. Decode it by using standard Base64, take the first 16 bytes as the initialization vector, and decrypt the remaining bytes by using AES/CBC/PKCS5Padding.
   * 
   * @example
   * AgICAgICAgICAgICAgICAs+sp9yHakZDA+poFujaJexJbkzXm6PqZwKvcU02cIpA
   */
  encryptedAccessKeySecret?: string;
  /**
   * @remarks
   * The ciphertext of the temporary security token. Decode it by using standard Base64, take the first 16 bytes as the initialization vector, and decrypt the remaining bytes by using AES/CBC/PKCS5Padding.
   * 
   * @example
   * AwMDAwMDAwMDAwMDAwMDAzRAieKgJULKm3/u+5GoCPQvvekE5/6+8sjz+1FNHYzA
   */
  encryptedSecurityToken?: string;
  static names(): { [key: string]: string } {
    return {
      encryptedAccessKeyId: 'EncryptedAccessKeyId',
      encryptedAccessKeySecret: 'EncryptedAccessKeySecret',
      encryptedSecurityToken: 'EncryptedSecurityToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      encryptedAccessKeyId: 'string',
      encryptedAccessKeySecret: 'string',
      encryptedSecurityToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAklessTmpIdentityForPartnerResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The ciphertext strings of the three temporary credentials returned in the same call. Decrypt them separately and use them as a set.
   */
  credentials?: GetAklessTmpIdentityForPartnerResponseBodyDataCredentials;
  static names(): { [key: string]: string } {
    return {
      credentials: 'Credentials',
    };
  }

  static types(): { [key: string]: any } {
    return {
      credentials: GetAklessTmpIdentityForPartnerResponseBodyDataCredentials,
    };
  }

  validate() {
    if(this.credentials && typeof (this.credentials as any).validate === 'function') {
      (this.credentials as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetAklessTmpIdentityForPartnerResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business response data. If the call is successful, it contains the temporary credentials for the selected zero-trust role.
   */
  data?: GetAklessTmpIdentityForPartnerResponseBodyData;
  /**
   * @remarks
   * The business error code. If the call fails, you can use this code along with the Code in the gateway response to identify the cause of the failure.
   * 
   * @example
   * Param.Validation.Error
   */
  errorCode?: string;
  /**
   * @remarks
   * The business error message. If the call fails, you can troubleshoot the issue by using this message along with the Message and request ID in the gateway response.
   * 
   * @example
   * Parameter %s%s
   */
  errorMsg?: string;
  /**
   * @remarks
   * The ID of the request. Provide this value for troubleshooting.
   * 
   * @example
   * 01234567-89AB-CDEF-0123-456789ABCDEF
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the business call is successful. A value of true indicates that you can read Data.Credentials. A value of false indicates that credential retrieval failed.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMsg: 'ErrorMsg',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: GetAklessTmpIdentityForPartnerResponseBodyData,
      errorCode: 'string',
      errorMsg: 'string',
      requestId: 'string',
      success: 'boolean',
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

