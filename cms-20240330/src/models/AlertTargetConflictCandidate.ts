// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictOrigin } from "./AlertTargetConflictOrigin";


export class AlertTargetConflictCandidate extends $dara.Model {
  /**
   * @remarks
   * 绑定当前结果版本和 ObjectKey 的不透明引用，不是长期业务 ID 或授权凭据。
   */
  candidateRef?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；按实际数据库时区和精度解释，不是 DTS 追平时间，可为空。
   */
  gmtModified?: string;
  /**
   * @remarks
   * 新检测原样保存并返回本候选的原标识变体，不脱敏，不用于替代不透明 ObjectKey。
   */
  identifier?: string;
  /**
   * @remarks
   * 新检测原样保存并返回候选名称，不脱敏；按纯文本展示，不执行其中的 HTML。
   */
  name?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；本次检测最后完整观察该候选的时间。
   */
  observedAt?: string;
  /**
   * @remarks
   * 例如 DIRECT_WEBHOOK、CONTACT_CALLBACK；区分独立对象与联系人派生产物。
   */
  originKind?: string;
  /**
   * @remarks
   * 等价候选可以保留多个原点；新检测的原点业务标识与名称原样保存并返回，不脱敏，不返回物理行 ID。
   */
  origins?: AlertTargetConflictOrigin[];
  /**
   * @remarks
   * CMS、ARMS 或 OBS；是结果元数据，不是可选择检测范围的客户入参。
   */
  source?: string;
  static names(): { [key: string]: string } {
    return {
      candidateRef: 'candidateRef',
      gmtModified: 'gmtModified',
      identifier: 'identifier',
      name: 'name',
      observedAt: 'observedAt',
      originKind: 'originKind',
      origins: 'origins',
      source: 'source',
    };
  }

  static types(): { [key: string]: any } {
    return {
      candidateRef: 'string',
      gmtModified: 'string',
      identifier: 'string',
      name: 'string',
      observedAt: 'string',
      originKind: 'string',
      origins: { 'type': 'array', 'itemType': AlertTargetConflictOrigin },
      source: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.origins)) {
      $dara.Model.validateArray(this.origins);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

