// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeDDosEventMaxRequest extends $dara.Model {
  /**
   * @remarks
   * The end timestamp of the query. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1604073600
   */
  endTime?: number;
  /**
   * @remarks
   * The IP address of the Anti-DDoS Proxy instance that is under attack.
   * 
   * @example
   * 203.XX.XX.199
   */
  ip?: string;
  /**
   * @remarks
   * The start timestamp of the query. Unit: seconds.
   * 
   * This parameter is required.
   * 
   * @example
   * 1598889600
   */
  startTime?: number;
  static names(): { [key: string]: string } {
    return {
      endTime: 'EndTime',
      ip: 'Ip',
      startTime: 'StartTime',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endTime: 'number',
      ip: 'string',
      startTime: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

