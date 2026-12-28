// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUnknownThreatDetectEventRequest extends $dara.Model {
  /**
   * @remarks
   * The analysis result. Valid values:
   * - **black**: Abnormal process.
   * - **white**: Normal process.
   * 
   * @example
   * white
   */
  analyzeResult?: string;
  /**
   * @remarks
   * The page number of the current page for paging in a paged query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The unique identifier of the file.
   * 
   * @example
   * 0a212417e65c26ff133cfff28f6c****
   */
  hashKey?: string;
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
   * The maximum number of entries to return on each page for paging in a paged query.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The path of the parent process.
   * 
   * @example
   * /bin/bash
   */
  parentProcessPath?: string;
  /**
   * @remarks
   * The path of the process.
   * 
   * @example
   * /test
   */
  processPath?: string;
  /**
   * @remarks
   * Filters alerts by instance name or IP address.
   * 
   * @example
   * 10.167.XX.XX
   */
  remark?: string;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * >You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The status of the event. Valid values:
   * 
   * - **1**: Unhandled.
   * - **2**: Blocked.
   * - **3**: Ignored.
   * 
   * @example
   * 1
   */
  status?: number;
  /**
   * @remarks
   * The UUID of the server to query.
   * 
   * @example
   * 18b7336e-d469-473b-af83-8e5420f9****
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      analyzeResult: 'AnalyzeResult',
      currentPage: 'CurrentPage',
      hashKey: 'HashKey',
      lang: 'Lang',
      pageSize: 'PageSize',
      parentProcessPath: 'ParentProcessPath',
      processPath: 'ProcessPath',
      remark: 'Remark',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      status: 'Status',
      uuid: 'Uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyzeResult: 'string',
      currentPage: 'number',
      hashKey: 'string',
      lang: 'string',
      pageSize: 'number',
      parentProcessPath: 'string',
      processPath: 'string',
      remark: 'string',
      resourceDirectoryAccountId: 'number',
      status: 'number',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

