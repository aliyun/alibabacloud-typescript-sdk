// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeInventoryFileUploadSignatureResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The maximum file size allowed for uploads.
   * 
   * @example
   * 209715200
   */
  maxFileSizeBytes?: number;
  /**
   * @remarks
   * The parameter set that specifies the derived key.
   * 
   * @example
   * eyJleHBpcmFxxx
   */
  ossCredential?: string;
  /**
   * @remarks
   * The time of the request in ISO 8601 format.
   * 
   * @example
   * 20260617T093434Z
   */
  ossDate?: string;
  /**
   * @remarks
   * The STS token used to upload files to OSS. The token is valid for 1 hour.
   * 
   * @example
   * CAIS5QJ1q6Ft5xxx
   */
  ossSecurityToken?: string;
  /**
   * @remarks
   * The description information used for signature authentication.
   * 
   * @example
   * 6475cdb70e1a5xxx
   */
  ossSignature?: string;
  /**
   * @remarks
   * The signature version and algorithm.
   * 
   * @example
   * OSS4-HMAC-SHA256
   */
  ossSignatureVersion?: string;
  /**
   * @remarks
   * The policy content.
   * 
   * @example
   * eyJleHBpcxxx
   */
  policy?: string;
  /**
   * @remarks
   * The path for file uploads.
   * 
   * @example
   * metaagent_inventory/xxx
   */
  uploadDir?: string;
  /**
   * @remarks
   * The destination address for file uploads.
   * 
   * @example
   * https://dms-metaagentxxx
   */
  uploadHost?: string;
  static names(): { [key: string]: string } {
    return {
      maxFileSizeBytes: 'MaxFileSizeBytes',
      ossCredential: 'OssCredential',
      ossDate: 'OssDate',
      ossSecurityToken: 'OssSecurityToken',
      ossSignature: 'OssSignature',
      ossSignatureVersion: 'OssSignatureVersion',
      policy: 'Policy',
      uploadDir: 'UploadDir',
      uploadHost: 'UploadHost',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxFileSizeBytes: 'number',
      ossCredential: 'string',
      ossDate: 'string',
      ossSecurityToken: 'string',
      ossSignature: 'string',
      ossSignatureVersion: 'string',
      policy: 'string',
      uploadDir: 'string',
      uploadHost: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DescribeInventoryFileUploadSignatureResponseBody extends $dara.Model {
  /**
   * @remarks
   * The OSS direct upload signature information.
   */
  data?: DescribeInventoryFileUploadSignatureResponseBodyData;
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * UnknownError
   */
  errorCode?: string;
  /**
   * @remarks
   * The error message.
   * 
   * @example
   * UnknownError
   */
  errorMessage?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0C1CB646-1DE4-4AD0-B4A4-7D47DD52E931
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      data: 'Data',
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      data: DescribeInventoryFileUploadSignatureResponseBodyData,
      errorCode: 'string',
      errorMessage: 'string',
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

