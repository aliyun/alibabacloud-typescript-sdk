// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetObjectScanEventRequest extends $dara.Model {
  /**
   * @remarks
   * The event ID.
   * 
   * @example
   * 81****
   */
  eventId?: string;
  /**
   * @remarks
   * Specifies the language for the request and response. Default value: **zh**. Valid values:
   * 
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'string',
      lang: 'string',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

