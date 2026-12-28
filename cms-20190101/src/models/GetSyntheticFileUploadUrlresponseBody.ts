// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSyntheticFileUploadURLResponseBody extends $dara.Model {
  /**
   * @remarks
   * The file name corresponding to the upload URL. If a non-empty file name is provided, the server removes the extension and appends a UUID and a millisecond timestamp to generate this name.
   * 
   * @example
   * root-ca_6fb87420-8de3-46c7-9a62-578adf053c11_1767225600000
   */
  fileName?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * F327B14E-7C6D-4912-A8F4-E9A12A7B5C63
   */
  requestId?: string;
  /**
   * @remarks
   * The OSS pre-signed URL used to upload the file. The URL is valid for 900 seconds. Use the `PUT` method to upload the file and set `Content-Type` to `application/x-www-form-urlencoded`. The example omits signature parameters. Use the complete temporary URL returned by the API operation for actual uploads.
   * 
   * @example
   * https://example.com/uploads/root-ca_6fb87420-8de3-46c7-9a62-578adf053c11_1767225600000
   */
  uploadURL?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
      requestId: 'RequestId',
      uploadURL: 'UploadURL',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
      requestId: 'string',
      uploadURL: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

