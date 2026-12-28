// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DescribeContainerTagsRequest extends $dara.Model {
  /**
   * @remarks
   * The application name.
   * 
   * @example
   * node-exporter
   */
  appName?: string;
  /**
   * @remarks
   * The ID of the container cluster to query.
   * > You can call the [DescribeGroupedContainerInstances](~~DescribeGroupedContainerInstances~~) operation to obtain the parameter value.
   * 
   * @example
   * c22143730ab6e40b09ec7c1c51d4d****
   */
  clusterId?: string;
  /**
   * @remarks
   * The number of the page to return. Default value: **1**.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The search field. Valid values:
   * 
   * - **namespace**: The namespace.
   * - **appName**: The application name.
   * - **image**: The image.
   * - **tag**: The tag.
   * 
   * This parameter is required.
   * 
   * @example
   * namespace
   */
  fieldName?: string;
  /**
   * @remarks
   * The value corresponding to the search field.
   * 
   * @example
   * demo4
   */
  fieldValue?: string;
  /**
   * @remarks
   * The namespace.
   * 
   * @example
   * test-name-01
   */
  namespace?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page during paging for a paged query. Default value: 200.
   * 
   * This parameter is required.
   * 
   * @example
   * 200
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the Resource Directory (folder).
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the parameter value.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      appName: 'AppName',
      clusterId: 'ClusterId',
      currentPage: 'CurrentPage',
      fieldName: 'FieldName',
      fieldValue: 'FieldValue',
      namespace: 'Namespace',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appName: 'string',
      clusterId: 'string',
      currentPage: 'number',
      fieldName: 'string',
      fieldValue: 'string',
      namespace: 'string',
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

