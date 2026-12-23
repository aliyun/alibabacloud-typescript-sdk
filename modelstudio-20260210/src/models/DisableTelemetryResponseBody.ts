// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableTelemetryResponseBody extends $dara.Model {
  /**
   * @remarks
   * The business error code. This parameter is usually empty or not returned when the request is successful.
   * 
   * @example
   * Telemetry.InvalidParams
   */
  code?: string;
  /**
   * @remarks
   * The business error message. This parameter is usually empty or not returned when the request is successful. The specific language is affected by `locale`.
   * 
   * @example
   * Invalid request parameters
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
   * Indicates whether the request was processed successfully. `true`: Success. `false`: Failure.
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

