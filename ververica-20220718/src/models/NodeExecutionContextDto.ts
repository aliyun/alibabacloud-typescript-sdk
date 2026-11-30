// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NodeExecutionContextDTO extends $dara.Model {
  /**
   * @remarks
   * The context key-value pairs passed during workflow node execution.
   * 
   * @example
   * {"workflowId":"00112233-4455-4677-8899-aabbccddeeff","workflowInstanceId":"11223344-5566-4788-99aa-bbccddeeff00","scheduleTime":"20261109120000","partitionGranularity":"{\"interval\":\"1\",\"timeUnit\":\"MINUTE\"}"}
   */
  context?: { [key: string]: string };
  static names(): { [key: string]: string } {
    return {
      context: 'context',
    };
  }

  static types(): { [key: string]: any } {
    return {
      context: { 'type': 'map', 'keyType': 'string', 'valueType': 'string' },
    };
  }

  validate() {
    if(this.context) {
      $dara.Model.validateMap(this.context);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

