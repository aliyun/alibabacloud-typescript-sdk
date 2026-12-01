// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { NodeType } from "./NodeType";
import { NodeTypeStatistic } from "./NodeTypeStatistic";


export class ListNodeTypesResponseBody extends $dara.Model {
  /**
   * @remarks
   * The collection of resource hypernode specifications.
   */
  hyperNodeTypes?: NodeType[];
  /**
   * @remarks
   * The collection of resource node specifications.
   */
  nodeTypes?: NodeType[];
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * The node statistics information for the specification under the specified filter conditions.
   */
  statistics?: NodeTypeStatistic[];
  static names(): { [key: string]: string } {
    return {
      hyperNodeTypes: 'HyperNodeTypes',
      nodeTypes: 'NodeTypes',
      requestId: 'RequestId',
      statistics: 'Statistics',
    };
  }

  static types(): { [key: string]: any } {
    return {
      hyperNodeTypes: { 'type': 'array', 'itemType': NodeType },
      nodeTypes: { 'type': 'array', 'itemType': NodeType },
      requestId: 'string',
      statistics: { 'type': 'array', 'itemType': NodeTypeStatistic },
    };
  }

  validate() {
    if(Array.isArray(this.hyperNodeTypes)) {
      $dara.Model.validateArray(this.hyperNodeTypes);
    }
    if(Array.isArray(this.nodeTypes)) {
      $dara.Model.validateArray(this.nodeTypes);
    }
    if(Array.isArray(this.statistics)) {
      $dara.Model.validateArray(this.statistics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

