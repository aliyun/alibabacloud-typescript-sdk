// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictQualityIssue extends $dara.Model {
  /**
   * @remarks
   * 发生配置质量问题的安全候选引用。
   */
  candidateRef?: string;
  /**
   * @remarks
   * 关联字段的安全不透明引用，可为空。
   */
  fieldRef?: string;
  /**
   * @remarks
   * 新检测原样保存并返回业务标识，不脱敏。
   */
  identifier?: string;
  /**
   * @remarks
   * 安全配置质量规则码，不包含原始配置或解析异常。
   */
  issueCode?: string;
  /**
   * @remarks
   * 绑定当前版本的不透明质量提示键。
   */
  issueKey?: string;
  /**
   * @remarks
   * 安全通用说明，不包含 URL、动态敏感键、凭证或原始配置。
   */
  message?: string;
  /**
   * @remarks
   * 新检测原样保存并返回对象名称，不脱敏；按纯文本展示。
   */
  name?: string;
  /**
   * @remarks
   * 关联目标身份的不透明键，不证明本对象同时有内容冲突。
   */
  objectKey?: string;
  /**
   * @remarks
   * CONTACT、CONTACT_GROUP、ALERT_ROBOT 或 WEBHOOK。
   */
  objectType?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；生成本提示的完整观察时间。
   */
  observedAt?: string;
  /**
   * @remarks
   * 区分独立对象和联系人派生产物的安全原点类型。
   */
  originKind?: string;
  /**
   * @remarks
   * 本轮读取的 CMS/ARMS 来源或其派生产物；不驱动 OBS-only 质量扫描。
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      candidateRef: 'candidateRef',
      fieldRef: 'fieldRef',
      identifier: 'identifier',
      issueCode: 'issueCode',
      issueKey: 'issueKey',
      message: 'message',
      name: 'name',
      objectKey: 'objectKey',
      objectType: 'objectType',
      observedAt: 'observedAt',
      originKind: 'originKind',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidateRef: 'string',
      fieldRef: 'string',
      identifier: 'string',
      issueCode: 'string',
      issueKey: 'string',
      message: 'string',
      name: 'string',
      objectKey: 'string',
      objectType: 'string',
      observedAt: 'string',
      originKind: 'string',
      source: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

