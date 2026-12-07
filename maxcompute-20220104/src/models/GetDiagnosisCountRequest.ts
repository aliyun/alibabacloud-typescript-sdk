// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetDiagnosisCountRequest extends $dara.Model {
  /**
   * @remarks
   * The start time of the query, specified as a UNIX timestamp in seconds. The value must be greater than 0 and earlier than the value of to.
   * 
   * This parameter is required.
   * 
   * @example
   * 1735689600
   */
  from?: number;
  /**
   * @remarks
   * The end time of the query, specified as a UNIX timestamp in seconds. The value must be greater than the value of from, and the difference between the two values must not exceed 604,800 seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1735776000
   */
  to?: number;
  static names(): { [key: string]: string } {
    return {
      from: 'from',
      to: 'to',
    };
  }

  static types(): { [key: string]: any } {
    return {
      from: 'number',
      to: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

