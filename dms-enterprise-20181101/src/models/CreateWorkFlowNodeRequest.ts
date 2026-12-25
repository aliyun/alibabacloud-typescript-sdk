// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkFlowNodeRequest extends $dara.Model {
  /**
   * @remarks
   * The description of the approval node.
   * 
   * This parameter is required.
   * 
   * @example
   * For test use
   */
  comment?: string;
  /**
   * @remarks
   * The name of the approval node.
   * 
   * This parameter is required.
   * 
   * @example
   * TestNode
   */
  nodeName?: string;
  /**
   * @remarks
   * The list of DMS user IDs. Separate multiple user IDs with commas (,). You can call the ListUsers operation to obtain the user IDs.
   * 
   * This parameter is required.
   * 
   * @example
   * 1,2
   */
  userIdList?: string;
  static names(): { [key: string]: string } {
    return {
      comment: 'Comment',
      nodeName: 'NodeName',
      userIdList: 'UserIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      nodeName: 'string',
      userIdList: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

