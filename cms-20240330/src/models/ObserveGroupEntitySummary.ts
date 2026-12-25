// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ObserveGroupEntitySummary extends $dara.Model {
  /**
   * @remarks
   * 实体分类。
   * 
   * @example
   * acs
   */
  entityCategory?: string;
  /**
   * @remarks
   * 该类型实体总数。
   * 
   * @example
   * 9
   */
  entityCount?: number;
  /**
   * @remarks
   * 实体域。
   * 
   * @example
   * acs
   */
  entityDomain?: string;
  /**
   * @remarks
   * 实体类型。
   * 
   * @example
   * acs.rocketmq.topic
   */
  entityType?: string;
  /**
   * @remarks
   * 该类型主实体数量。
   * 
   * @example
   * 0
   */
  mainCount?: number;
  /**
   * @remarks
   * 该类型关联子实体数量。
   * 
   * @example
   * 9
   */
  relatedCount?: number;
  static names(): { [key: string]: string } {
    return {
      entityCategory: 'entityCategory',
      entityCount: 'entityCount',
      entityDomain: 'entityDomain',
      entityType: 'entityType',
      mainCount: 'mainCount',
      relatedCount: 'relatedCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      entityCategory: 'string',
      entityCount: 'number',
      entityDomain: 'string',
      entityType: 'string',
      mainCount: 'number',
      relatedCount: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

