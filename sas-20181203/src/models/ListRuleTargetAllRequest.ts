// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListRuleTargetAllRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the container cluster to query. You can call the [DescribeGroupedContainerInstances](https://help.aliyun.com/document_detail/182997.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * cfa7e2fb8c221483ba59e098c34c6****
   */
  clusterId?: string;
  /**
   * @remarks
   * The ID of the resource folder member accounts (Alibaba Cloud account). You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      clusterId: 'ClusterId',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clusterId: 'string',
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

