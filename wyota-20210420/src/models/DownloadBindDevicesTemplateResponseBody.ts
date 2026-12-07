// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DownloadBindDevicesTemplateResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The download URL of the template for batch importing restricted logon devices.
   * 
   * @example
   * https://download.example.com/device-import-template.xlsx
   */
  downloadUrl?: string;
  static names(): { [key: string]: string } {
    return {
      downloadUrl: 'DownloadUrl',
    };
  }

  static types(): { [key: string]: any } {
    return {
      downloadUrl: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class DownloadBindDevicesTemplateResponseBody extends $dara.Model {
  /**
   * @remarks
   * The status code that indicates the business processing result. If the call fails, you can use this code along with the error message for troubleshooting.
   * 
   * @example
   * PARAM_ERROR
   */
  code?: string;
  /**
   * @remarks
   * The template download result.
   */
  data?: DownloadBindDevicesTemplateResponseBodyData;
  /**
   * @remarks
   * The HTTP status code.
   * 
   * @example
   * 400
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * The error message returned when the call fails.
   * 
   * @example
   * parameter error
   */
  message?: string;
  /**
   * @remarks
   * The request ID, which is used to trace the call.
   * 
   * @example
   * 00000000-0000-4000-8000-000000000001
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the call is successful. true indicates success, and false indicates failure.
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      httpStatusCode: 'HttpStatusCode',
      message: 'Message',
      requestId: 'RequestId',
      success: 'Success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      data: DownloadBindDevicesTemplateResponseBodyData,
      httpStatusCode: 'number',
      message: 'string',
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

