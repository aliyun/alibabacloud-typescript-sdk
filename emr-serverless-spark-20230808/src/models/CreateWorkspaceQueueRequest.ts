// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateWorkspaceQueueRequestResourceSpec extends $dara.Model {
  /**
   * @remarks
   * The upper limit of workspace resources.
   * 
   * @example
   * 1000
   */
  cu?: number;
  /**
   * @remarks
   * Specifies whether the CPU sub-queue is declared as exclusive. If set to true, the queue reserves minCu CUs (requires 1 ≤ minCu ≤ cu/maxCu; missing or out-of-bounds values are rejected by the backend with a 400 error), and the corresponding quota is deducted from the minimum quota of the workspace root quota. If set to false or not specified, the minimum quota of the queue is always 0, which is consistent with the historical semantics since version 1.23.0. Only CPU sub-queues participate in this semantics: parent_queue and GPU queues ignore this field, and the minCu value passed for non-exclusive queues is treated as 0. This value is stored in the database as user intent (workspace_queue.exclusive), and the actual reserved capacity is carried by minResource.cpu. The exclusivity flag delivered to the scheduling side is only allowed on the workspace root quota. It is derived by the backend based on whether there is a direct CPU sub-queue declared as exclusive, and is not delivered along with sub-queues.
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
   * The number of GPU machines. This parameter is valid only for subscription instances.
   * 
   * @example
   * 8
   */
  gpuMachineNum?: number;
  /**
   * @remarks
   * The maximum number of CUs.
   * 
   * @example
   * 4
   */
  maxCu?: number;
  /**
   * @remarks
   * The reserved capacity (minimum CUs) for an exclusive queue. The cu and maxCu parameters still represent the upper limit. This parameter is valid only when exclusive is set to true, and must meet the condition 1 ≤ minCu ≤ cu/maxCu. If exclusive is not set to true, this value is ignored and treated as 0. The minimum quota for non-exclusive queues is always 0.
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

export class CreateWorkspaceQueueRequest extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Ray Cluster for dev.
   */
  description?: string;
  /**
   * @remarks
   * The list of GPU instance types.
   * 
   * @example
   * ["ecs.gn7i-c16g1.4xlarge"]
   */
  gpuSpec?: string[];
  /**
   * @remarks
   * The Ray cluster instance ID.
   * 
   * @example
   * ray-k7nm8ahl5te4tg91-ey7blpbg
   */
  instanceId?: string;
  /**
   * @remarks
   * The billing method of the instance. Valid values:
   * 
   * - PayAsYouGo: pay-as-you-go
   * - Pre: subscription
   * 
   * @example
   * PayAsYouGo
   */
  paymentType?: string;
  /**
   * @remarks
   * Specifies whether resource prefetch is enabled.
   * 
   * @example
   * false
   */
  preheat?: boolean;
  /**
   * @remarks
   * The type of the queue, such as CPU or GPU.
   * 
   * @example
   * CPU
   */
  queueCategory?: string;
  /**
   * @remarks
   * The resource specifications.
   * 
   * @example
   * {"cu":20,"maxCu":50,"exclusive":true,"minCu":10}
   */
  resourceSpec?: CreateWorkspaceQueueRequestResourceSpec;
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
      gpuSpec: 'gpuSpec',
      instanceId: 'instanceId',
      paymentType: 'paymentType',
      preheat: 'preheat',
      queueCategory: 'queueCategory',
      resourceSpec: 'resourceSpec',
      workspaceId: 'workspaceId',
      workspaceQueueName: 'workspaceQueueName',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      gpuSpec: { 'type': 'array', 'itemType': 'string' },
      instanceId: 'string',
      paymentType: 'string',
      preheat: 'boolean',
      queueCategory: 'string',
      resourceSpec: CreateWorkspaceQueueRequestResourceSpec,
      workspaceId: 'string',
      workspaceQueueName: 'string',
      regionId: 'string',
    };
  }

  validate() {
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

