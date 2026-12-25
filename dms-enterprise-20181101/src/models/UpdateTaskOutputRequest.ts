// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskOutputRequest extends $dara.Model {
  /**
   * @remarks
   * The node ID. You can call the [GetTaskInstanceRelation](https://help.aliyun.com/document_detail/424711.html) operation to obtain this parameter.
   * 
   * This parameter is required.
   * 
   * @example
   * 14059
   */
  nodeId?: string;
  /**
   * @remarks
   * The node output variable.
   * 
   * @example
   * {"outputs":[{"row":0, "column":-1,"combiner":","}"extractMethod":"{\"row\":0,\"column\":-1,\"combiner\":\",\"}",   "variableName":"var", // variable  "description":"For demo" // variable description}]}
   */
  nodeOutput?: string;
  /**
   * @remarks
   * The tenant ID.
   * > You can move the pointer over the profile picture in the upper-right corner of the console and view the tenant ID. For more information, see [View tenant information](https://help.aliyun.com/document_detail/181330.html).
   * 
   * @example
   * 3***
   */
  tid?: number;
  static names(): { [key: string]: string } {
    return {
      nodeId: 'NodeId',
      nodeOutput: 'NodeOutput',
      tid: 'Tid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeId: 'string',
      nodeOutput: 'string',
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

