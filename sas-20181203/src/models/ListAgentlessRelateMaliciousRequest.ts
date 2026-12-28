// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAgentlessRelateMaliciousRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page for the paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The event ID.
   * > Note: This parameter is actually required. If it is not provided, the API returns HTTP 400, Code -101, and Message: aliUid or eventId is null.
   * > You can call the [ListAgentlessMaliciousFiles](~~ListAgentlessMaliciousFiles~~) operation to obtain this parameter from the List[].Id field in the response.
   * 
   * @example
   * 80****
   */
  eventId?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese.
   * - **en**: English.
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page for the paging query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The batch processing scenario. Valid values:
   * - same_file_md5: Same file MD5 hash.
   * - default: Same alerting type. This is the default value.
   * 
   * @example
   * default
   */
  scenario?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      eventId: 'EventId',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      scenario: 'Scenario',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      eventId: 'number',
      lang: 'string',
      pageSize: 'string',
      resourceDirectoryAccountId: 'number',
      scenario: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

