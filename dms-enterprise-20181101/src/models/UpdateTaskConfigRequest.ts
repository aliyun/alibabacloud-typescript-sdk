// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskConfigRequest extends $dara.Model {
  /**
   * @remarks
   * The advanced configuration of the node. The value is in JSON string format.
   * 
   * This parameter is required.
   * 
   * @example
   * { "rerun":{ "rerunEnable":true,  "rerunCount":1,   "rerunInterval":10 } }
   */
  nodeConfig?: string;
  /**
   * @remarks
   * The node ID. You can call the [GetTaskInstanceRelation](https://help.aliyun.com/document_detail/424711.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 43****
   */
  nodeId?: string;
  /**
   * @remarks
   * The tenant ID. You can call the [GetUserActiveTenant](https://help.aliyun.com/document_detail/198073.html) or [ListUserTenants](https://help.aliyun.com/document_detail/198074.html) operation to obtain this parameter.
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      nodeConfig: 'NodeConfig',
      nodeId: 'NodeId',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeConfig: 'string',
      nodeId: 'string',
      tid: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

