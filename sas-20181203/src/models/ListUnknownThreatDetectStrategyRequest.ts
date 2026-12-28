// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListUnknownThreatDetectStrategyRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page when paging in a paged query.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * @example
   * 210****
   */
  id?: string;
  /**
   * @remarks
   * The policy name.
   * 
   * @example
   * strategy****
   */
  name?: string;
  /**
   * @remarks
   * The number of entries to return on the current page when paging in a paged query.
   * 
   * This parameter is required.
   * 
   * @example
   * 20
   */
  pageSize?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud accounts) in the resource directory folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The whitelist mode. Valid values:
   * 
   * - **hash**: process hash
   * - **path**: process path
   * 
   * @example
   * hash
   */
  studyMode?: string;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      id: 'Id',
      name: 'Name',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      studyMode: 'StudyMode',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'string',
      id: 'string',
      name: 'string',
      pageSize: 'string',
      resourceDirectoryAccountId: 'number',
      studyMode: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

