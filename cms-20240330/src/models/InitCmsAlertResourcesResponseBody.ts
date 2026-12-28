// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitCmsAlertResourcesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business status code. The string `200` is returned when the alert resources are successfully initialized.
   * 
   * @example
   * 200
   */
  code?: string;
  /**
   * @remarks
   * The error message returned when initialization fails. This field is omitted when initialization succeeds. An example of this field is the `InvalidWorkspaceName` error (HTTP 400) prompt returned when the workspace name contains invalid characters. A `code` value of `200` indicates successful initialization.
   * 
   * @example
   * The workspace name contains invalid characters.
   */
  message?: string;
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 7D36CBD2-8BE4-4C41-9B28-1A52BF7B54E9
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      message: 'message',
      requestId: 'requestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

