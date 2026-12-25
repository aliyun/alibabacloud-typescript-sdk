// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeImageFixTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the returned results. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The end timestamp of the repair tasks to query, in milliseconds.
   * 
   * @example
   * 1635575219000
   */
  endTime?: number;
  /**
   * @remarks
   * The page size Settings in a paged query specify the number of repair nodes to return on each page during paging. Default value: **20**, which indicates that 20 repair nodes are displayed on each page.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The start timestamp of the repair tasks to query, in milliseconds.
   * 
   * @example
   * 1634725571000
   */
  startTime?: number;
  /**
   * @remarks
   * The status of the image repair tasks to query. Valid values:
   * 
   * - **1**: Repairing.
   * - **2**: Succeeded.
   * - **3**: Failed.
   * 
   * @example
   * 1
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      endTime: 'EndTime',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      startTime: 'StartTime',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      endTime: 'number',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
      startTime: 'number',
      status: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

