// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetAttackPathEventDetailRequest extends $dara.Model {
  /**
   * @remarks
   * The event ID.
   * > You can call the [ListAttackPathEvent](~~ListAttackPathEvent~~) operation to query the event ID.
   * > Note: This parameter is actually required. If it is not provided, the API returns InvalidParam (HTTP 400) with the error message "The parameter EventId should not be null".
   * 
   * @example
   * 123
   */
  eventId?: number;
  /**
   * @remarks
   * The data source. Default value: **default**. Valid values:
   * - **caasm**: Attack surface.
   * - **default**: Attack path.
   * 
   * @example
   * default
   */
  eventSource?: string;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * en
   */
  lang?: string;
  /**
   * @remarks
   * The ID of the member account in the resource directory (Alibaba Cloud account).
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      eventId: 'EventId',
      eventSource: 'EventSource',
      lang: 'Lang',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      eventId: 'number',
      eventSource: 'string',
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

