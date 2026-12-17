// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ConversionDataRequest extends $dara.Model {
  /**
   * @remarks
   * The reported value for conversion rate monitoring.
   * > The value must be of the double type and fall within the range of [0, 1].
   * 
   * This parameter is required.
   * 
   * @example
   * 0.53
   */
  conversionRate?: string;
  /**
   * @remarks
   * The time when the conversion rate is observed. The value must be a UNIX timestamp in milliseconds.
   * 
   * > If this parameter is not specified, the current timestamp is used by default.
   * 
   * @example
   * 1349055900000
   */
  reportTime?: number;
  static names(): { [key: string]: string } {
    return {
      conversionRate: 'ConversionRate',
      reportTime: 'ReportTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conversionRate: 'string',
      reportTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

