// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetOpaClusterNamespaceListRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the cluster to query. You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain this value.
   * 
   * @example
   * ca0faf43e33904ecbb6c695df7906****
   */
  clusterId?: string;
  /**
   * @remarks
   * The number of the current page in a paging query.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The namespace name.
   * 
   * @example
   * sit
   */
  nameSpaceName?: string;
  /**
   * @remarks
   * The maximum number of entries to return per page in a paging query. Default value: **20**.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      currentPage: 'CurrentPage',
      nameSpaceName: 'NameSpaceName',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
      currentPage: 'number',
      nameSpaceName: 'string',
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

