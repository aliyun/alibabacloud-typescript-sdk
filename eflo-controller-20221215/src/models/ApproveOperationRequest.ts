// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApproveOperationRequest extends $dara.Model {
  /**
   * @remarks
   * The node ID.
   * 
   * @example
   * e01-cn-zvp2tgykr08
   */
  nodeId?: string;
  /**
   * @remarks
   * The O&M type. Different O&M operations are performed based on the O&M type. Valid values:
   * - RepairMachine: Performs node self-healing through offline maintenance.
   *   - Called when the CMS event category is a node hardware fault.
   * - RebootMachine: Performs node self-healing through restart and repair.
   *   - Called when the CMS event category is a fault that requires a node restart.
   * - UpgradeMachine: Performs node O&M through shutdown maintenance.
   *   - Called when the CMS event category is node system O&M.
   * 
   * @example
   * RepairMachine
   */
  operationType?: string;
  static names(): { [key: string]: string } {
    return {
      nodeId: 'NodeId',
      operationType: 'OperationType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      nodeId: 'string',
      operationType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

