// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetCalendarRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the scheduling calendar to query. You can obtain the ID from the `PagingInfo.Calendars[].Id` parameter returned by the [ListCalendars](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListCalendars) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 12345
   */
  id?: number;
  static names(): { [key: string]: string } {
    return {
      id: 'Id',
    };
  }

  static types(): { [key: string]: any } {
    return {
      id: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

