// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateTaskContentV2Request extends $dara.Model {
  /**
   * @remarks
   * The updated configuration content of the node.
   * 
   * > If the SQL type in the configuration content is SELECT, convert it to INSERT or CREATE.
   * 
   * @example
   * { "dbId": 521****, "sql":" INSERT/CREATE SQL",   "dbType":"mysql" }
   */
  nodeContent?: string;
  /**
   * @remarks
   * The ID of the node. You can call the [GetTaskInstanceRelation](https://help.aliyun.com/document_detail/424711.html) API operation to obtain the value of this parameter.
   * 
   * @example
   * 449***
   */
  nodeId?: string;
  static names(): { [key: string]: string } {
    return {
      nodeContent: 'NodeContent',
      nodeId: 'NodeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeContent: 'string',
      nodeId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

