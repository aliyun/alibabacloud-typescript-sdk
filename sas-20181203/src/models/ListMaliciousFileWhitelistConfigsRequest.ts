// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListMaliciousFileWhitelistConfigsRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned page. Pages start from 1. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The alert name. Valid values:
   * - ALL: all alert types
   * 
   * @example
   * ALL
   */
  eventName?: string;
  /**
   * @remarks
   * The event IDs.
   * 
   * >Notice: **[Deprecated]**</notice>
   * 
   * @example
   * 123
   * 
   * @deprecated
   */
  idList?: number;
  /**
   * @remarks
   * The language of the request and response. Default value: **zh**. Valid values:
   * - **zh**: Chinese
   * - **en**: English
   * 
   * @example
   * zh
   */
  lang?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in a paging query. Default value: 20.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The business source. This parameter can be left empty. Default value: agentless.
   * 
   * @example
   * agentless
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      eventName: 'EventName',
      idList: 'IdList',
      lang: 'Lang',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      source: 'Source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      eventName: 'string',
      idList: 'number',
      lang: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

