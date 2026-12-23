// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteExporterOutputResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. A value of `200` indicates that the deletion was successful, and other values indicate failure.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The processing result message returned by the API.
   * 
   * @example
   * Success
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 2DECF751-7AFA-43BB-8C63-2B6B07E51AE1
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the deletion was successful. A value of `true` indicates success, and a value of `false` indicates failure.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
      success: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

