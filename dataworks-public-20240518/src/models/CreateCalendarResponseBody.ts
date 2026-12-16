// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateCalendarResponseBody extends $dara.Model {
  /**
   * @remarks
   * The ID of the created scheduling calendar. You can pass this ID to [GetCalendar](https://api.aliyun.com/document/dataworks-public/2024-05-18/GetCalendar) to query the calendar configuration.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 6A6CBE87-9F91-1323-B680-E7A7065XXXXX
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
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

