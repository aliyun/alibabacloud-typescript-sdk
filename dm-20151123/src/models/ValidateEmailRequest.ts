// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ValidateEmailRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to allow requests to be transferred to an asynchronous queue for delayed processing when the IP pool rate limit is reached.
   * 
   * @example
   * false
   */
  asyncOnRateLimit?: boolean;
  /**
   * @remarks
   * Specifies whether to check the graylist. Default value: false. The result is asynchronously notified through EventBridge.
   * 
   * @example
   * true
   */
  checkGraylist?: boolean;
  /**
   * @remarks
   * The email address to be validated.
   * 
   * This parameter is required.
   * 
   * @example
   * xxx@yyy.com
   */
  email?: string;
  /**
   * @remarks
   * The check type. Valid values:
   * 
   * - FULL: enables all check capabilities, including SMTP probing. Because SMTP probing involves remote connections, the overall latency is high. This value is suitable for scenarios that are not sensitive to response time. A single check consumes one address validation quota. In this mode, the UNKNOWN status is not metered.
   * - BASIC_ONLY: enables all check capabilities except SMTP probing, with low latency. This value is suitable for scenarios that are sensitive to response time, such as real-time validation of email addresses during registration to check whether the address is a disposable email or an abnormal address such as an MX forwarding address, to defend against batch registration by the cyber underground economy chain. A single check consumes one-third of an address validation quota. In this mode, the UNKNOWN status is metered.
   * 
   * @example
   * FULL
   */
  probeType?: string;
  /**
   * @remarks
   * The timeout period for the check, in seconds. If this parameter is not specified or is set to 0, the default value is 20 seconds in FULL mode and 3 seconds in BASIC_ONLY mode. If a value from 1 to 20 is specified, the specified value is used. If a value greater than 20 is specified, 20 seconds is used. This value specifies the maximum wait time for the check. The check returns immediately if it completes early. Overhead such as quota checks is not included in the timeout period.
   * 
   * @example
   * 20
   */
  timeout?: number;
  static names(): { [key: string]: string } {
    return {
      asyncOnRateLimit: 'AsyncOnRateLimit',
      checkGraylist: 'CheckGraylist',
      email: 'Email',
      probeType: 'ProbeType',
      timeout: 'Timeout',
    };
  }

  static types(): { [key: string]: any } {
    return {
      asyncOnRateLimit: 'boolean',
      checkGraylist: 'boolean',
      email: 'string',
      probeType: 'string',
      timeout: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

