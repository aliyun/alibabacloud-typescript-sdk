// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ObserveGroupEntitySummary } from "./ObserveGroupEntitySummary";
import { ObserveGroupInstance } from "./ObserveGroupInstance";
import { ObserveGroupRuleCount } from "./ObserveGroupRuleCount";


export class ObserveGroupDiscoverRulesPreview extends $dara.Model {
  /**
   * @remarks
   * 本次预览使用的全局关联目录版本。
   * 
   * @example
   * 03ac8b5b92cb9c2675119d64c31d2520c069647aa9b88979df1bb115472c02b4
   */
  catalogRevision?: string;
  /**
   * @remarks
   * 本页返回实体数量。
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * 按实体类型统计的主实体、关联子实体及总数。
   */
  entitySummaries?: ObserveGroupEntitySummary[];
  /**
   * @remarks
   * 经实体角色、类型与关键词过滤后的总数。
   * 
   * @example
   * 12
   */
  filteredCount?: number;
  /**
   * @remarks
   * 本页匹配实体列表。
   */
  instances?: ObserveGroupInstance[];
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
   * 本页最多返回实体数量。
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * 下一页令牌，空表示无下一页。
   * 
   * @example
   * eyJvZmZzZXQiOjEwLCJyZXF1ZXN0SGFzaCI6IjAzYWM4YjViOTJjYjljMjY3NTExOWQ2NGMzMWQyNTIwYzA2OTY0N2FhOWI4ODk3OWRmMWJiMTE1NDcyYzAyYjQifQ==
   */
  nextToken?: string;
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
   * 按规则分别统计的主实体、关联子实体及总数。
   */
  ruleCounts?: ObserveGroupRuleCount[];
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
      catalogRevision: 'catalogRevision',
      count: 'count',
      entitySummaries: 'entitySummaries',
      filteredCount: 'filteredCount',
      instances: 'instances',
      mainCount: 'mainCount',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
      relatedCount: 'relatedCount',
      ruleCounts: 'ruleCounts',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      catalogRevision: 'string',
      count: 'number',
      entitySummaries: { 'type': 'array', 'itemType': ObserveGroupEntitySummary },
      filteredCount: 'number',
      instances: { 'type': 'array', 'itemType': ObserveGroupInstance },
      mainCount: 'number',
      maxResults: 'number',
      nextToken: 'string',
      relatedCount: 'number',
      ruleCounts: { 'type': 'array', 'itemType': ObserveGroupRuleCount },
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.entitySummaries)) {
      $dara.Model.validateArray(this.entitySummaries);
    }
    if(Array.isArray(this.instances)) {
      $dara.Model.validateArray(this.instances);
    }
    if(Array.isArray(this.ruleCounts)) {
      $dara.Model.validateArray(this.ruleCounts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

