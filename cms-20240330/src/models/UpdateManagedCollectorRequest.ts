// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateManagedCollectorRequestTelemetry extends $dara.Model {
  /**
   * @remarks
   * 是否向指定客户 SLS Project 投递 Collector 自监控日志和指标。true 表示开启，false 表示关闭。
   * 
   * @example
   * false
   */
  enabled?: boolean;
  /**
   * @remarks
   * 客户自监控日志和指标的目标 SLS Project 名称。开启投递时使用当前账号下已存在、已授权的 Project。
   * 
   * @example
   * collector-telemetry-example
   */
  project?: string;
  /**
   * @remarks
   * 自监控目标 SLS Project 所在的地域 ID；应与指定 Project 的实际地域一致。
   * 
   * @example
   * cn-shanghai
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      enabled: 'enabled',
      project: 'project',
      regionId: 'regionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enabled: 'boolean',
      project: 'string',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpdateManagedCollectorRequest extends $dara.Model {
  /**
   * @remarks
   * 幂等令牌，非预检的创建和修改请求须提供。长度为 1 至 64 个可见 ASCII 字符；同一请求重试时沿用原值，不同配置变更使用新值。
   * 
   * @example
   * collector-create-20261210-001
   */
  clientToken?: string;
  /**
   * @remarks
   * Collector 开源版本号。可选值由当前地域的 ListManagedCollectorRuntimeVersions 返回；切换版本时同时提交与目标版本匹配的完整 configYaml。
   * 
   * @example
   * 0.165.0
   */
  collectorVersion?: string;
  /**
   * @remarks
   * 该版本 Collector 使用的完整原生 YAML 字符串，UTF-8 编码不超过 256 KiB。OTLP receiver 协议须与选定的 protocols 一致；Trace pipeline 可引用平台注入的 otlp_grpc/arms exporter。
   * 
   * @example
   * receivers:\n  otlp:\n    protocols:\n      grpc: {}\n      http: {}\nprocessors:\n  batch: {}\nservice:\n  pipelines:\n    traces:\n      receivers: [otlp]\n      processors: [batch]\n      exporters: [otlp_grpc/arms]\n
   */
  configYaml?: string;
  /**
   * @remarks
   * 是否仅执行管控预检。true 只返回预检结果，不创建或更新实例；false 受理实际变更，默认 false。
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * 并发校验的实例修订号。先调用 GetManagedCollector 取得 collector.revision，再将该值原样传入；修订不匹配时本次修改不会受理。
   * 
   * @example
   * 1
   */
  expectedVersion?: number;
  /**
   * @remarks
   * 已开启的 OTLP 接收协议集合，可包含 grpc 和 http，分别对应 4317、4318 端口。
   * 
   * @example
   * ["grpc", "http"]
   */
  protocols?: string[];
  /**
   * @remarks
   * 是否恢复上一版运行配置。true 时不与 collectorVersion、configYaml、protocols 或 tlsSecretRef 的新值同时提交；默认 false。
   * 
   * @example
   * false
   */
  restorePrevious?: boolean;
  /**
   * @remarks
   * Collector 自监控日志和指标向客户 SLS Project 投递的配置或结果。
   */
  telemetry?: UpdateManagedCollectorRequestTelemetry;
  /**
   * @remarks
   * 已授权的 OTLP 接收端双向 TLS 凭证引用名称。使用平台可解析的引用，不在本参数中提交证书或私钥正文。
   * 
   * @example
   * collector-tls
   */
  tlsSecretRef?: string;
  static names(): { [key: string]: string } {
    return {
      clientToken: 'clientToken',
      collectorVersion: 'collectorVersion',
      configYaml: 'configYaml',
      dryRun: 'dryRun',
      expectedVersion: 'expectedVersion',
      protocols: 'protocols',
      restorePrevious: 'restorePrevious',
      telemetry: 'telemetry',
      tlsSecretRef: 'tlsSecretRef',
    };
  }

  static types(): { [key: string]: any } {
    return {
      clientToken: 'string',
      collectorVersion: 'string',
      configYaml: 'string',
      dryRun: 'boolean',
      expectedVersion: 'number',
      protocols: { 'type': 'array', 'itemType': 'string' },
      restorePrevious: 'boolean',
      telemetry: UpdateManagedCollectorRequestTelemetry,
      tlsSecretRef: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.protocols)) {
      $dara.Model.validateArray(this.protocols);
    }
    if(this.telemetry && typeof (this.telemetry as any).validate === 'function') {
      (this.telemetry as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

