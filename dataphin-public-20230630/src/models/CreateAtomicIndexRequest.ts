// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAtomicIndexRequestCommandLogics extends $dara.Model {
  /**
   * @remarks
   * 必填，传基于本项来源字段的计算表达式，如 SUM(amount)。不要传完整 SELECT 语句。
   * 
   * This parameter is required.
   * 
   * @example
   * SUM(rpc_amount)
   */
  expression?: string;
  /**
   * @remarks
   * 每条计算逻辑必填，传布尔值 true 或 false，表示结果能否累加。不可用省略代替 false。
   * 
   * This parameter is required.
   * 
   * @example
   * true
   */
  isAccSum?: boolean;
  /**
   * @remarks
   * 必填，业务对象选择其已关联的维度表，业务活动选择其已关联的事实表。传有查看权限的已提交逻辑表 ID。每种时效配置一条逻辑，不支持流式表。
   * 
   * This parameter is required.
   * 
   * @example
   * 223390
   */
  modelId?: number;
  /**
   * @remarks
   * 事件事实表可省略。流程事实表必填，传该表已提交的事件时间字段 ID。维度表和快照事实表必填，传统计周期标识字段 ID，并填写 TimeFormat。
   * 
   * @example
   * 223393
   */
  timeColumnId?: number;
  /**
   * @remarks
   * 维度表和快照事实表必填，写与 TimeColumnId 中数据一致的时间格式，如 yyyyMMdd。事件、流程事实表可省略。
   * 
   * @example
   * yyyy-MM-dd HH:mm:ss
   */
  timeFormat?: string;
  static names(): { [key: string]: string } {
    return {
      expression: 'Expression',
      isAccSum: 'IsAccSum',
      modelId: 'ModelId',
      timeColumnId: 'TimeColumnId',
      timeFormat: 'TimeFormat',
    };
  }

  static types(): { [key: string]: any } {
    return {
      expression: 'string',
      isAccSum: 'boolean',
      modelId: 'number',
      timeColumnId: 'number',
      timeFormat: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAtomicIndexRequestCommand extends $dara.Model {
  /**
   * @remarks
   * 必填，传当前业务板块中已上线的业务对象或业务活动 ID。选择业务对象时使用维度表，选择业务活动时使用事实表。
   * 
   * This parameter is required.
   * 
   * @example
   * 223386
   */
  bizEntityId?: number;
  /**
   * @remarks
   * 必填，指标结果的数据类型，例如 BIGINT 或 DOUBLE。须与计算结果和项目引擎相符。
   * 
   * This parameter is required.
   * 
   * @example
   * BIGINT
   */
  dataType?: string;
  /**
   * @remarks
   * 选填，填写业务含义。
   * 
   * @example
   * c21c3ac0aa
   */
  description?: string;
  /**
   * @remarks
   * 必填，非空中文名，用于在产品界面展示和按名称检索。
   * 
   * This parameter is required.
   * 
   * @example
   * 联调c21c3ac0aa
   */
  displayName?: string;
  /**
   * @remarks
   * 必填，传非空数组。每个时效只配置一次。每项都须指定 IsAccSum，包括 false。
   * 
   * This parameter is required.
   */
  logics?: CreateAtomicIndexRequestCommandLogics[];
  /**
   * @remarks
   * 选填，指标的业务口径说明，如“按订单实付金额统计，扣除退款”。不用于执行计算。
   * 
   * @example
   * 汇总联调金额
   */
  metricDefinition?: string;
  /**
   * @remarks
   * 必填，传完整英文名。请使用符合命名规范的唯一英文名，后续表达式引用时使用英文名。
   * 
   * This parameter is required.
   * 
   * @example
   * c21c3ac0aa
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      bizEntityId: 'BizEntityId',
      dataType: 'DataType',
      description: 'Description',
      displayName: 'DisplayName',
      logics: 'Logics',
      metricDefinition: 'MetricDefinition',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizEntityId: 'number',
      dataType: 'string',
      description: 'string',
      displayName: 'string',
      logics: { 'type': 'array', 'itemType': CreateAtomicIndexRequestCommandLogics },
      metricDefinition: 'string',
      name: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.logics)) {
      $dara.Model.validateArray(this.logics);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateAtomicIndexRequest extends $dara.Model {
  /**
   * @remarks
   * 必填，以 JSON 对象传入。以下示例使用事件事实表。示例 {"Name":"pay_amount","DisplayName":"支付金额","BizEntityId":202,"DataType":"DOUBLE","Logics":[{"ModelId":301,"Expression":"SUM(amount)","IsAccSum":true}]}。示例中的 ID、名称和表达式请替换为实际值。
   * 
   * This parameter is required.
   */
  command?: CreateAtomicIndexRequestCommand;
  /**
   * @remarks
   * 必填，操作所在的租户 ID。项目、业务板块及引用的模型必须属于该租户。后续查询和提交使用同一租户。
   * 
   * This parameter is required.
   * 
   * @example
   * 30001011
   */
  opTenantId?: number;
  /**
   * @remarks
   * 选填，实际操作用户的 ID 字符串。操作后查询异步结果时，须保持操作用户一致。
   * 
   * @example
   * 30001011
   */
  opUserId?: string;
  /**
   * @remarks
   * 必填，传目标项目的正整数 ID。基础模式操作生产环境，标准模式操作开发环境，无需另传 Env。
   * 
   * This parameter is required.
   * 
   * @example
   * 7308813864180736
   */
  projectId?: number;
  static names(): { [key: string]: string } {
    return {
      command: 'Command',
      opTenantId: 'OpTenantId',
      opUserId: 'OpUserId',
      projectId: 'ProjectId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      command: CreateAtomicIndexRequestCommand,
      opTenantId: 'number',
      opUserId: 'string',
      projectId: 'number',
    };
  }

  validate() {
    if(this.command && typeof (this.command as any).validate === 'function') {
      (this.command as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

