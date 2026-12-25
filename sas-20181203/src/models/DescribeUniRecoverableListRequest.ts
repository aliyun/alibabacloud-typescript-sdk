// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeUniRecoverableListRequest extends $dara.Model {
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The name of the database.
   * 
   * @example
   * msdb
   */
  database?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paged query. Default value: 20. If this parameter is left empty, 20 entries are returned during paging.
   * > Specify a value for PageSize.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the anti-ransomware backup policy for the database.
   * > You can call the [DescribeUniBackupPolicies](~~DescribeUniBackupPolicies~~) operation to query the value of this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 123
   */
  policyId?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      database: 'Database',
      pageSize: 'PageSize',
      policyId: 'PolicyId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      database: 'string',
      pageSize: 'number',
      policyId: 'number',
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

