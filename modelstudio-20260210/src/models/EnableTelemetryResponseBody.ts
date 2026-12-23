// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EnableTelemetryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. This parameter is usually empty or not returned when the call is successful.
   * 
   * @example
   * Telemetry.StatusUpdateFailed
   */
  code?: string;
  /**
   * @remarks
   * The business error message. This parameter is usually empty or not returned when the call is successful. The language is determined by the `locale` parameter.
   * 
   * @example
   * Telemetry status update failed, please try again later
   */
  errorMessage?: string;
  /**
   * @remarks
   * The request ID, which is used to locate and troubleshoot issues.
   * 
   * @example
   * 01A1F397-6D12-12CF-9575-FF4383C5EA11
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the request was successful. Valid values:
   * - `true`: The request was successful.
   * - `false`: The request failed.
   * 
   * @example
   * true
   */
  success?: boolean;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      errorMessage: 'errorMessage',
      requestId: 'requestId',
      success: 'success',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      errorMessage: 'string',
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

