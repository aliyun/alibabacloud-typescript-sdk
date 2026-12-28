// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListHoneypotRequest extends $dara.Model {
  /**
   * @remarks
   * The page number of the current page in paging queries.
   * 
   * @example
   * 1
   */
  currentPage?: number;
  /**
   * @remarks
   * The honeypot IDs.
   */
  honeypotIds?: string[];
  /**
   * @remarks
   * The name of the honeypot.
   * 
   * @example
   * mx-rouyi
   */
  honeypotName?: string;
  /**
   * @remarks
   * The ID of the honeypot management node.
   * 
   * @example
   * a882e590-b87b-45a6-87b9-d0a3e5a0****
   */
  nodeId?: string;
  /**
   * @remarks
   * The name of the honeypot management node.
   * 
   * @example
   * honeypot_master
   */
  nodeName?: string;
  /**
   * @remarks
   * The maximum number of entries to return on each page in paging queries.
   * 
   * @example
   * 20
   */
  pageSize?: number;
  /**
   * @remarks
   * The ID of the member account in the resource directory. The member account is an Alibaba Cloud account.
   * > You can call the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain the value of this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  static names(): { [key: string]: string } {
    return {
      currentPage: 'CurrentPage',
      honeypotIds: 'HoneypotIds',
      honeypotName: 'HoneypotName',
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      pageSize: 'PageSize',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      currentPage: 'number',
      honeypotIds: { 'type': 'array', 'itemType': 'string' },
      honeypotName: 'string',
      nodeId: 'string',
      nodeName: 'string',
      pageSize: 'number',
      resourceDirectoryAccountId: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.honeypotIds)) {
      $dara.Model.validateArray(this.honeypotIds);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

