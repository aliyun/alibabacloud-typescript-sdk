// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class NodeExecutionStatusDTO extends $dara.Model {
  /**
   * @remarks
   * The ID of the execution instance for the workflow node.
   * 
   * @example
   * 00112233-4455-4677-8899-aabbccddeeff
   */
  executionId?: string;
  /**
   * @remarks
   * The name of the project workspace.
   * 
   * @example
   * test-flink-bigdata-default
   */
  namespace?: string;
  /**
   * @remarks
   * The ID of the resource associated with the workflow node.
   * 
   * @example
   * 5a27a3aa-c5b9-4dc1-8c86-be57d2d6****
   */
  resourceId?: string;
  /**
   * @remarks
   * The execution status of the workflow node.
   * 
   * @example
   * SUCCESS
   */
  status?: string;
  /**
   * @remarks
   * The type of the workflow node.
   * 
   * @example
   * MATERIALIZED_TABLE
   */
  type?: string;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * 710d6a64d8****
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      executionId: 'executionId',
      namespace: 'namespace',
      resourceId: 'resourceId',
      status: 'status',
      type: 'type',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      executionId: 'string',
      namespace: 'string',
      resourceId: 'string',
      status: 'string',
      type: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

