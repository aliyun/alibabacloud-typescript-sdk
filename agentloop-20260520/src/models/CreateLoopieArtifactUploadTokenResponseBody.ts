// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateLoopieArtifactUploadTokenResponseBody extends $dara.Model {
  /**
   * @remarks
   * The AccessKey ID of the upload credential, which corresponds to the OSSAccessKeyId form field.
   * 
   * @example
   * STS.****
   */
  accessId?: string;
  /**
   * @remarks
   * The Loopie artifact directory. After the upload, concatenate the file name to this directory to obtain the artifact file path.
   * 
   * @example
   * upload/
   */
  artifactPath?: string;
  /**
   * @remarks
   * The OSS object key prefix. Concatenate the file name to this prefix to form the key of the upload form.
   * 
   * @example
   * example/upload/
   */
  dir?: string;
  /**
   * @remarks
   * The expiration time of the upload credential. The value is a UNIX timestamp in seconds.
   * 
   * @example
   * 1796115900
   */
  expire?: number;
  /**
   * @remarks
   * The form submission URL of OSS PostObject.
   * 
   * @example
   * https://example-bucket.oss-cn-beijing.aliyuncs.com
   */
  host?: string;
  /**
   * @remarks
   * The maximum size of a single uploaded file, in bytes.
   * 
   * @example
   * 104857600
   */
  maxSize?: number;
  /**
   * @remarks
   * The Base64-encoded upload policy, which corresponds to the policy form field.
   * 
   * @example
   * eyJleHBpcmF0aW9uIjoi****
   */
  policy?: string;
  /**
   * @remarks
   * The unique identifier of the request, which is used for troubleshooting.
   * 
   * @example
   * 7B6B5D4C-3F28-4AE2-9BCF-98B4A7A3C211
   */
  requestId?: string;
  /**
   * @remarks
   * The Security Token Service (STS) temporary security token. If this field is returned, specify it in the x-oss-security-token form field.
   * 
   * @example
   * CAISdemo****
   */
  securityToken?: string;
  /**
   * @remarks
   * The signature of the upload policy, which corresponds to the signature form field.
   * 
   * @example
   * demoSign****
   */
  signature?: string;
  /**
   * @remarks
   * The HTTP status code returned by OSS upon a successful upload, which corresponds to the success_action_status form field.
   * 
   * @example
   * 200
   */
  successActionStatus?: string;
  static names(): { [key: string]: string } {
    return {
      accessId: 'accessId',
      artifactPath: 'artifactPath',
      dir: 'dir',
      expire: 'expire',
      host: 'host',
      maxSize: 'maxSize',
      policy: 'policy',
      requestId: 'requestId',
      securityToken: 'securityToken',
      signature: 'signature',
      successActionStatus: 'successActionStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessId: 'string',
      artifactPath: 'string',
      dir: 'string',
      expire: 'number',
      host: 'string',
      maxSize: 'number',
      policy: 'string',
      requestId: 'string',
      securityToken: 'string',
      signature: 'string',
      successActionStatus: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

