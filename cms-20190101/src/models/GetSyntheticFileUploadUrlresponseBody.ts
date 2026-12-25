// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetSyntheticFileUploadURLResponseBody extends $dara.Model {
  /**
   * @example
   * root-ca_6fb87420-8de3-46c7-9a62-578adf053c11_1767225600000
   */
  fileName?: string;
  /**
   * @example
   * F327B14E-7C6D-4912-A8F4-E9A12A7B5C63
   */
  requestId?: string;
  /**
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

