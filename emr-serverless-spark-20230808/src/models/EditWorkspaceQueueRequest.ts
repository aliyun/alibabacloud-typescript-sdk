// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class EditWorkspaceQueueRequestResourceSpec extends $dara.Model {
  /**
   * @remarks
   * The upper limit of resources for the workspace queue.
   * 
   * @example
   * 1000
   */
  cu?: number;
  /**
   * @remarks
   * Specifies whether the CPU subqueue is declared as exclusive. If set to true, the queue reserves minCu CUs (requires 1 ≤ minCu ≤ cu or maxCu; missing or out-of-bounds values are rejected by the backend with a 400 error), and the corresponding quota is deducted from the minimum quota of the workspace root. If set to false or not provided, the minimum quota of the queue is always 0, which is consistent with the historical semantics since version 1.23.0. Only CPU subqueues participate in this semantics: parent_queue and GPU queues ignore this field, and the minCu value passed for non-exclusive queues is treated as 0. This value is stored in the database as user intent (workspace_queue.exclusive), and the actual reserved amount is carried by minResource.cpu. The exclusive flag delivered to the scheduling side is only allowed to appear on the workspace root quota. It is derived by the backend based on whether there are direct CPU subqueues declared as exclusive, and is not delivered along with the subqueues.
   * 
   * @example
   * true
   */
  exclusive?: boolean;
  /**
   * @remarks
   * The number of GPUs.
   * 
   * @example
   * 100
   */
  gpu?: number;
  /**
   * @remarks
   * The number of GPU machines.
   * 
   * @example
   * 2
   */
  gpuMachineNum?: number;
  /**
   * @remarks
   * The maximum number of CUs.
   * 
   * @example
   * 2
   */
  maxCu?: number;
  /**
   * @remarks
   * The reserved amount (minimum CUs) for an exclusive queue. The cu and maxCu parameters still represent the upper limit. This parameter is valid only when exclusive is set to true, and must meet the condition 1 ≤ minCu ≤ cu or maxCu. If exclusive is not set to true, this value is ignored and treated as 0. The minimum quota for non-exclusive queues is always 0.
   * 
   * @example
   * 10
   */
  minCu?: number;
  static names(): { [key: string]: string } {
    return {
      cu: 'cu',
      exclusive: 'exclusive',
      gpu: 'gpu',
      gpuMachineNum: 'gpuMachineNum',
      maxCu: 'maxCu',
      minCu: 'minCu',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cu: 'number',
      exclusive: 'boolean',
      gpu: 'number',
      gpuMachineNum: 'number',
      maxCu: 'number',
      minCu: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class EditWorkspaceQueueRequest extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * test queue
   */
  description?: string;
  /**
   * @remarks
   * The queue environment types.
   * 
   * @example
   * ["dev"]
   */
  environments?: string[];
  /**
   * @remarks
   * The list of GPU models.
   * 
   * @example
   * ["ecs.gn7i-c16g1.4xlarge"]
   */
  gpuSpec?: string[];
  /**
   * @remarks
   * The ID of the subscription GPU quota instance.
   * 
   * @example
   * i-bp1gpuexample****
   */
  instanceId?: string;
  /**
   * @remarks
   * The resource specifications.
   * 
   * @example
   * {"cu":20,"maxCu":50,"exclusive":true,"minCu":10}
   */
  resourceSpec?: EditWorkspaceQueueRequestResourceSpec;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * w-975bcfda9625****
   */
  workspaceId?: string;
  /**
   * @remarks
   * The name of the workspace queue.
   * 
   * @example
   * dev_queue
   */
  workspaceQueueName?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      environments: 'environments',
      gpuSpec: 'gpuSpec',
      instanceId: 'instanceId',
      resourceSpec: 'resourceSpec',
      workspaceId: 'workspaceId',
      workspaceQueueName: 'workspaceQueueName',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      environments: { 'type': 'array', 'itemType': 'string' },
      gpuSpec: { 'type': 'array', 'itemType': 'string' },
      instanceId: 'string',
      resourceSpec: EditWorkspaceQueueRequestResourceSpec,
      workspaceId: 'string',
      workspaceQueueName: 'string',
      regionId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.environments)) {
      $dara.Model.validateArray(this.environments);
    }
    if(Array.isArray(this.gpuSpec)) {
      $dara.Model.validateArray(this.gpuSpec);
    }
    if(this.resourceSpec && typeof (this.resourceSpec as any).validate === 'function') {
      (this.resourceSpec as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

