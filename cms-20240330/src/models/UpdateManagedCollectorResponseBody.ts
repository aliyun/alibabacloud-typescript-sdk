// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateManagedCollectorResponseBodyValidation extends $dara.Model {
  /**
   * @remarks
   * 本次变更是否涉及私网接收协议的监听调整。true 表示需要调整，false 表示不需要。
   * 
   * @example
   * false
   */
  listenersChange?: boolean;
  /**
   * @remarks
   * 本次变更是否涉及工作负载替换。true 表示需要替换，false 表示不需要。
   * 
   * @example
   * true
   */
  podReplacement?: boolean;
  /**
   * @remarks
   * 本次管控预检是否通过。true 表示通过；预检不启动 Collector，也不替代目标开源版本运行后的配置兼容性验证。
   * 
   * @example
   * true
   */
  valid?: boolean;
  static names(): { [key: string]: string } {
    return {
      listenersChange: 'listenersChange',
      podReplacement: 'podReplacement',
      valid: 'valid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      listenersChange: 'boolean',
      podReplacement: 'boolean',
      valid: 'boolean',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateManagedCollectorResponseBody extends $dara.Model {
  /**
   * @remarks
   * 托管 Collector 实例标识。创建接口返回该值；查询、修改和删除时使用同一实例标识。
   * 
   * @example
   * mc-0123456789abcdef0123456789abcdef
   */
  collectorId?: string;
  /**
   * @remarks
   * 本次请求的唯一标识，用于定位服务端请求和排查问题。
   * 
   * @example
   * 473469C7-AA6F-4DC5-B3DB-A3DC0DE3C83E
   */
  requestId?: string;
  /**
   * @remarks
   * 实例修订号，表示管控已受理的实例变更修订。修改时将查询得到的当前值传入 expectedVersion。
   * 
   * @example
   * 1
   */
  revision?: number;
  /**
   * @remarks
   * 实例状态：Creating（创建中）、Running（运行中）、Updating（更新中）、Failed（失败）、Deleting（删除中）、Deleted（已删除）。操作受理后的状态不代表异步部署或清理已经完成。
   * 
   * @example
   * Updating
   */
  status?: string;
  /**
   * @remarks
   * 管控预检结果；仅 dryRun 请求返回，不启动 Collector。
   */
  validation?: UpdateManagedCollectorResponseBodyValidation;
  static names(): { [key: string]: string } {
    return {
      collectorId: 'collectorId',
      requestId: 'requestId',
      revision: 'revision',
      status: 'status',
      validation: 'validation',
    };
  }

  static types(): { [key: string]: any } {
    return {
      collectorId: 'string',
      requestId: 'string',
      revision: 'number',
      status: 'string',
      validation: UpdateManagedCollectorResponseBodyValidation,
    };
  }

  validate() {
    if(this.validation && typeof (this.validation as any).validate === 'function') {
      (this.validation as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

