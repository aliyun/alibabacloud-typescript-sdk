// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReportNodeStatusRequest extends $dara.Model {
  /**
   * @remarks
   * The detailed description of the issue.
   * 
   * This parameter is required.
   * 
   * @example
   * GPU 0 reporting XID 79 (fallen off bus)
   */
  description?: string;
  /**
   * @remarks
   * The diagnosis type. Currently, only COMPREHENSIVE (comprehensive diagnosis) is supported. Specifying QUICK returns a 400 error (Only COMPREHENSIVE diagnosis type is supported). The actual supported values are subject to the server.
   * 
   * This parameter is required.
   * 
   * @example
   * COMPREHENSIVE
   */
  diagnosisType?: string;
  /**
   * @remarks
   * The node ID. You can report multiple nodes at a time by separating node IDs with commas, such as e01-eowpxmsldd,e01-eowpxmslxx. A maximum of 20 nodes can be reported at a time. If only one ID is specified, a single node is reported.
   * 
   * This parameter is required.
   * 
   * @example
   * e01-eowpxmsldd,e01-eowpxmslxx
   */
  nodeId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      diagnosisType: 'DiagnosisType',
      nodeId: 'NodeId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      diagnosisType: 'string',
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

