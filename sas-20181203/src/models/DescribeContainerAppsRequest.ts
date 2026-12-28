// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeContainerAppsRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster. Note: This parameter is required. If it is not provided, the service returns an HTTP 400 error with error code -101. Automated tools must treat this parameter as required and provide it before the call.
   * 
   * @example
   * ca0a686115432429ca26cf780f5e9fff5
   */
  clusterId?: string;
  /**
   * @remarks
   * The page number for paging during a paged query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The application value to query. Fuzzy match is supported.
   * 
   * @example
   * cas-adad-qeqwe
   */
  fieldValue?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page for paging in a paged query. The default value is 20. If this parameter is left empty, 20 entries are returned by default. > Specify a value for PageSize.
   * 
   * This parameter is required.
   * 
   * @example
   * 200
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder (Alibaba Cloud account). > Invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      currentPage: 'CurrentPage',
      fieldValue: 'FieldValue',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      currentPage: 'number',
      fieldValue: 'string',
      pageSize: 'number',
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

