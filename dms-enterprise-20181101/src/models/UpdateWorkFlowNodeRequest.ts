// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateWorkFlowNodeRequest extends $dara.Model {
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
   * The node ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 1
   */
  nodeId?: number;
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
   * The list of DMS user IDs. Separate multiple user IDs with commas (,). You can call ListUsers to obtain user IDs.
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
      nodeId: 'NodeId',
      nodeName: 'NodeName',
      userIdList: 'UserIdList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      nodeId: 'number',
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

