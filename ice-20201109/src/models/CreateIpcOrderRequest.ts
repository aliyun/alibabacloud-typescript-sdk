// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateIpcOrderRequest extends $dara.Model {
  /**
   * @remarks
   * The capability. Valid values:
   * - understand: image understanding, supporting 300 image understanding tasks per day
   * - understand-reid: image understanding with ReID, supporting 300 image understanding tasks per day
   * - search: search, supporting 75 searches per day
   * - understand-search: image understanding and search, supporting 300 image understanding tasks and 75 searches per day
   * - understand-reid-search: image understanding with ReID and search, supporting 300 image understanding tasks and 75 searches per day
   * 
   * @example
   * understand
   */
  capability?: string;
  /**
   * @remarks
   * The device ID.
   * 
   * @example
   * d123
   */
  deviceId?: string;
  /**
   * @remarks
   * The subscription period. Valid values:
   * - month: monthly subscription, calculated as 30 days
   * - quarter: quarterly subscription, calculated as 90 days
   * - year: annual subscription, calculated as 365 days
   * 
   * @example
   * month
   */
  period?: string;
  static names(): { [key: string]: string } {
    return {
      capability: 'Capability',
      deviceId: 'DeviceId',
      period: 'Period',
    };
  }

  static types(): { [key: string]: any } {
    return {
      capability: 'string',
      deviceId: 'string',
      period: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

