// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeSyncAssetTaskListRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the page number of the page to return. Default value: 1.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The end timestamp of the IDC scan task to query, in milliseconds.
   * 
   * @example
   * 1662430077000
   */
  endTime?: number;
  /**
   * @remarks
   * Specifies the maximum number of entries to return on each page in a paged query. The default number of entries per page for paging is 20. If the PageSize parameter is left empty, 20 entries are returned by default. Specify a value for this parameter.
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
   * The start timestamp of the IDC scan task to query, in milliseconds.
   * 
   * @example
   * 1652063828796
   */
  startTime?: number;
  /**
   * @remarks
   * The name of the task.
   * 
   * @example
   * IDC_PROBE_SCAN***
   */
  taskName?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      endTime: 'EndTime',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      startTime: 'StartTime',
      taskName: 'TaskName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      endTime: 'number',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      startTime: 'number',
      taskName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

