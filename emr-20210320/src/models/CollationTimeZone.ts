// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CollationTimeZone extends $dara.Model {
  /**
   * @remarks
   * The current UTC offset.
   * 
   * @example
   * UTC+08:00
   */
  currentTimeOffset?: string;
  /**
   * @remarks
   * The IANA time zone identifier.
   * 
   * @example
   * Asia/Shanghai
   */
  timeZone?: string;
  static names(): { [key: string]: string } {
    return {
      currentTimeOffset: 'CurrentTimeOffset',
      timeZone: 'TimeZone',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentTimeOffset: 'string',
      timeZone: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

