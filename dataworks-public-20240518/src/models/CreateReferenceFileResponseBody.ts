// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateReferenceFileResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The name of the file for which the upload task has been accepted. You must query the final upload status.
   * 
   * @example
   * knowledge.md
   */
  fileName?: string;
  static names(): { [key: string]: string } {
    return {
      fileName: 'FileName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      fileName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateReferenceFileResponseBody extends $dara.Model {
  /**
   * @remarks
   * The BFF response code. The string `200` indicates success.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The reference file for which the upload task has been accepted.
   * 
   * @example
   * {"FileName":"knowledge.md"}
   */
  data?: CreateReferenceFileResponseBodyData;
  /**
   * @remarks
   * The description of the BFF request result. This parameter may be empty if the request is successful.
   * 
   * @example
   * success
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0000-ABCD-1234
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: CreateReferenceFileResponseBodyData,
      message: 'string',
      requestId: 'string',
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

