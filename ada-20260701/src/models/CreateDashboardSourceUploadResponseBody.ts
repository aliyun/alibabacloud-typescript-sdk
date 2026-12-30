// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateDashboardSourceUploadResponseBody extends $dara.Model {
  /**
   * @remarks
   * The expiration time of the upload ticket and the signed form. The value is a UNIX timestamp in milliseconds. The ticket is valid for 15 minutes from the time of creation. If you submit a request after the ticket expires, the 410 SourceUpload.Expired error is returned.
   * 
   * @example
   * 1795166100000
   */
  expiresAt?: number;
  /**
   * @remarks
   * The key-value pairs of the signed fields required for form upload. When you submit the upload request, these fields must be placed before the file field. Keep them secure to prevent leakage.
   * 
   * @example
   * {"key":"tmp-resource/0123456789abcdef0123456789abcdef/source.json","policy":"eyJleHBpcmF0aW9uIjoiMjAyNi0xMS0yMFQwOToxNTowMFoifQ==","OSSAccessKeyId":"STS.ExampleAccessKeyId","signature":"exampleSignatureValue=","x-oss-security-token":"exampleSecurityToken","x-oss-forbid-overwrite":"true","Content-Type":"application/json"}
   */
  formFields?: { [key: string]: string };
  /**
   * @remarks
   * The unique identity of the request. This ID is used for Tracing Analysis and troubleshooting.
   * 
   * @example
   * 0A1B2C3D-4E5F-6789-ABCD-EF0123456789
   */
  requestId?: string;
  /**
   * @remarks
   * The ID of the signed temporary upload ticket. After the upload is complete, pass this ID as is to the SourceUploadId parameter of CreateDashboard or UpdateDashboard.
   * 
   * @example
   * dsu_exampleUploadTicketPayload.0123456789abcdef0123456789abcdef0123456789a
   */
  uploadId?: string;
  /**
   * @remarks
   * The OSS URL that receives the multipart/form-data POST upload request.
   * 
   * @example
   * https://example-bucket.oss-cn-hangzhou.aliyuncs.com
   */
  uploadUrl?: string;
  static names(): { [key: string]: string } {
    return {
      expiresAt: 'ExpiresAt',
      formFields: 'FormFields',
      requestId: 'RequestId',
      uploadId: 'UploadId',
      uploadUrl: 'UploadUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expiresAt: 'number',
      formFields: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
      requestId: 'string',
      uploadId: 'string',
      uploadUrl: 'string',
    };
  }

  validate() {
    if(this.formFields) {
      $dara.Model.validateMap(this.formFields);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

