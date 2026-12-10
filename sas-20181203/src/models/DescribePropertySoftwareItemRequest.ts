// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribePropertySoftwareItemRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies the current page number of the returned results.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * Specifies whether to forcibly refresh the data to query.
   * 
   * @example
   * true
   */
  forceFlush?: boolean;
  /**
   * @remarks
   * Specifies the name of the software to query.
   * 
   * @example
   * test
   */
  name?: string;
  /**
   * @remarks
   * Specifies the number of entries to return on each page.
   * 
   * @example
   * 10
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts in the resource folder. The member accounts are Alibaba Cloud accounts.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      forceFlush: 'ForceFlush',
      name: 'Name',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      forceFlush: 'boolean',
      name: 'string',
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

