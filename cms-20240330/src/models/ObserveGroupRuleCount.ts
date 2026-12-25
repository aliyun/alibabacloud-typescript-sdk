// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupRuleCount extends $dara.Model {
  /**
   * @remarks
   * 去重后的主实体数量。
   * 
   * @example
   * 3
   */
  mainCount?: number;
  /**
   * @remarks
   * 去重后的关联子实体数量。
   * 
   * @example
   * 9
   */
  relatedCount?: number;
  /**
   * @remarks
   * 纳管规则稳定 ID。
   * 
   * @example
   * rule-rocketmq-prod
   */
  ruleId?: string;
  /**
   * @remarks
   * 去重后的实体总数。
   * 
   * @example
   * 12
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      mainCount: 'mainCount',
      relatedCount: 'relatedCount',
      ruleId: 'ruleId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mainCount: 'number',
      relatedCount: 'number',
      ruleId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

