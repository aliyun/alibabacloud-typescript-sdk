// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateCalendarResponseBody extends $dara.Model {
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 6A6CBE87-9F91-1323-B680-E7A7065XXXXX
   */
  requestId?: string;
  /**
   * @remarks
   * The updated version number. The version number increments by 1 after each successful update. You can call the [ListCalendarVersions](https://api.aliyun.com/document/dataworks-public/2024-05-18/ListCalendarVersions) operation to query the version history.
   * 
   * @example
   * 2
   */
  version?: number;
  static names(): { [key: string]: string } {
    return {
      requestId: 'RequestId',
      version: 'Version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      requestId: 'string',
      version: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

