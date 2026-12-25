// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class RecipeSpec extends $dara.Model {
  /**
   * @remarks
   * 单个 Pod 的 CPU 规格，Kubernetes quantity 字符串（如 "4"）
   * 
   * @example
   * 4
   */
  CPU?: string;
  /**
   * @remarks
   * ECS 实例规格名称。当前启动 RLJob 时不支持此字段，请省略；非空值会返回 Recipe.InvalidParameter。示例仅说明名称格式。
   * 
   * @example
   * ecs.gn7i-c8g1.2xlarge
   */
  ecsSpec?: string;
  /**
   * @remarks
   * 单个 Pod 的 GPU 数量（如 "1"）
   * 
   * @example
   * 1
   */
  GPU?: string;
  /**
   * @remarks
   * 显卡类型（如 "A100"），支持值从既有配额 / 规格 API 获取
   * 
   * @example
   * A100
   */
  GPUType?: string;
  /**
   * @remarks
   * 单个 Pod 的内存规格，Kubernetes quantity 字符串（如 "8Gi"），指主机内存而非 GPU 显存
   * 
   * @example
   * 8Gi
   */
  memory?: string;
  /**
   * @remarks
   * 该条目的 Pod 数量，缺省 1；仅当大于 0 时生效，否则由下游 RLJob 采用默认值 1
   * 
   * @example
   * 1
   */
  podCount?: number;
  /**
   * @remarks
   * 配额 ID；当前 RLJob 启动路径要求单一配额，多配额尚不支持
   * 
   * @example
   * quotag2uo09dyp40
   */
  quotaId?: string;
  /**
   * @remarks
   * 单个 Pod 的共享内存规格，Kubernetes quantity 字符串（如 "4Gi"）
   * 
   * @example
   * 4Gi
   */
  sharedMemory?: string;
  static names(): { [key: string]: string } {
    return {
      CPU: 'CPU',
      ecsSpec: 'EcsSpec',
      GPU: 'GPU',
      GPUType: 'GPUType',
      memory: 'Memory',
      podCount: 'PodCount',
      quotaId: 'QuotaId',
      sharedMemory: 'SharedMemory',
    };
  }

  static types(): { [key: string]: any } {
    return {
      CPU: 'string',
      ecsSpec: 'string',
      GPU: 'string',
      GPUType: 'string',
      memory: 'string',
      podCount: 'number',
      quotaId: 'string',
      sharedMemory: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

