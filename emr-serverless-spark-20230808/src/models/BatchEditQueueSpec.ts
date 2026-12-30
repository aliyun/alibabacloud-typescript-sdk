// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ResourceSpec } from "./ResourceSpec";


export class BatchEditQueueSpec extends $dara.Model {
  /**
   * @remarks
   * 队列描述。不传表示不修改。
   * 
   * @example
   * 开发调试队列
   */
  description?: string;
  /**
   * @remarks
   * 运行环境。不传表示不修改。
   */
  environments?: string[];
  /**
   * @remarks
   * GPU 机型列表。不传表示不修改。
   */
  gpuSpec?: string[];
  /**
   * @remarks
   * 资源规格（绝对目标值）。不传表示只修改描述 / 环境 / gpuSpec，不重算配额。
   */
  resourceSpec?: ResourceSpec;
  /**
   * @remarks
   * 队列名称。
   * 
   * This parameter is required.
   * 
   * @example
   * dev_queue
   */
  workspaceQueueName?: string;
  static names(): { [key: string]: string } {
    return {
      description: 'description',
      environments: 'environments',
      gpuSpec: 'gpuSpec',
      resourceSpec: 'resourceSpec',
      workspaceQueueName: 'workspaceQueueName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      environments: { 'type': 'array', 'itemType': 'string' },
      gpuSpec: { 'type': 'array', 'itemType': 'string' },
      resourceSpec: ResourceSpec,
      workspaceQueueName: 'string',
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

