// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeLogAutoScalePolicyResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether automatic capacity expansion for logs is enabled. Valid values:
   * 
   * - **true**: enabled.
   * 
   * - **false**: disabled.
   * 
   * @example
   * true
   */
  expandEnabled?: boolean;
  /**
   * @remarks
   * The maximum capacity for automatic log expansion. Unit: TB.
   * 
   * @example
   * 10
   */
  expandMaxCapacityTB?: number;
  /**
   * @remarks
   * The log capacity increment for each expansion. Unit: TB.
   * 
   * @example
   * 0.1
   */
  expandStepTB?: number;
  /**
   * @remarks
   * The log usage threshold that triggers capacity expansion. Unit: percentage.
   * 
   * @example
   * 95
   */
  expandThresholdPercent?: number;
  /**
   * @remarks
   * The ID of the request.
   * 
   * @example
   * 0C4ADFD4-5B7D-591D-A607-A45C*****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      expandEnabled: 'ExpandEnabled',
      expandMaxCapacityTB: 'ExpandMaxCapacityTB',
      expandStepTB: 'ExpandStepTB',
      expandThresholdPercent: 'ExpandThresholdPercent',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expandEnabled: 'boolean',
      expandMaxCapacityTB: 'number',
      expandStepTB: 'number',
      expandThresholdPercent: 'number',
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

