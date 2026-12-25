// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictCountsByType } from "./AlertTargetConflictCountsByType";
import { AlertTargetConflictScope } from "./AlertTargetConflictScope";


export class AlertTargetConflictCurrentResult extends $dara.Model {
  /**
   * @remarks
   * 当前成功结果按目标身份去重的冲突数；零不等于没有质量提示。
   */
  conflictCount?: number;
  /**
   * @remarks
   * 四类对象分别统计的去重冲突数，不叠加比较对和冲突标签。
   */
  countsByType?: AlertTargetConflictCountsByType;
  /**
   * @remarks
   * CURRENT_UNIFIED_DB_AT_DETECTION：检测执行时读取的统一库，不是历史 dry-run 或每次查询的当前配置。
   */
  dataBasis?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；本结果原子发布的时间。
   */
  publishedAt?: string;
  /**
   * @remarks
   * 独立于内容冲突的配置质量提示总数，可通过 CONFIG_QUALITY 列表分页读取。
   */
  qualityIssueCount?: number;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；本轮读取区间的结束，不承诺整户单瞬间快照。
   */
  readCompletedAt?: string;
  /**
   * @remarks
   * ISO 8601 格式，包含时区；本轮读取区间的开始。
   */
  readStartedAt?: string;
  /**
   * @remarks
   * 最新成功发布的不透明版本，只能匹配当前结果，不能用于历史浏览。
   */
  resultVersion?: string;
  /**
   * @remarks
   * 生成本次成功结果的固定比较规则版本。
   */
  ruleVersion?: string;
  /**
   * @remarks
   * 本期固定范围为 CMS/ARMS 对照 OBS；sourceSystems、objectTypes 是字符串数组，两个范围标记为布尔值，不包含排班。
   */
  scope?: AlertTargetConflictScope;
  static names(): { [key: string]: string } {
    return {
      conflictCount: 'conflictCount',
      countsByType: 'countsByType',
      dataBasis: 'dataBasis',
      publishedAt: 'publishedAt',
      qualityIssueCount: 'qualityIssueCount',
      readCompletedAt: 'readCompletedAt',
      readStartedAt: 'readStartedAt',
      resultVersion: 'resultVersion',
      ruleVersion: 'ruleVersion',
      scope: 'scope',
    };
  }

  static types(): { [key: string]: any } {
    return {
      conflictCount: 'number',
      countsByType: AlertTargetConflictCountsByType,
      dataBasis: 'string',
      publishedAt: 'string',
      qualityIssueCount: 'number',
      readCompletedAt: 'string',
      readStartedAt: 'string',
      resultVersion: 'string',
      ruleVersion: 'string',
      scope: AlertTargetConflictScope,
    };
  }

  validate() {
    if(this.countsByType && typeof (this.countsByType as any).validate === 'function') {
      (this.countsByType as any).validate();
    }
    if(this.scope && typeof (this.scope as any).validate === 'function') {
      (this.scope as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

