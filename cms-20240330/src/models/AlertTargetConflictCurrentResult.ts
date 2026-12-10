// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictCountsByType } from "./AlertTargetConflictCountsByType";
import { AlertTargetConflictScope } from "./AlertTargetConflictScope";


export class AlertTargetConflictCurrentResult extends $dara.Model {
  /**
   * @remarks
   * The number of deduplicated conflicts by target identity in the current successful result. A value of zero does not indicate the absence of quality prompts.
   * 
   * @example
   * 12
   */
  conflictCount?: number;
  /**
   * @remarks
   * The number of deduplicated conflicts calculated separately for the four object types, without aggregating comparison pairs and conflict tags.
   */
  countsByType?: AlertTargetConflictCountsByType;
  /**
   * @remarks
   * The data basis. CURRENT_UNIFIED_DB_AT_DETECTION indicates the unified database read during detection execution, rather than a historical dry run or the current configuration for each query.
   * 
   * @example
   * CURRENT_UNIFIED_DB_AT_DETECTION
   */
  dataBasis?: string;
  /**
   * @remarks
   * The time when this result was atomically published in ISO 8601 format, including the time zone.
   * 
   * @example
   * 2026-11-17T17:02:10+08:00
   */
  publishedAt?: string;
  /**
   * @remarks
   * The total number of configuration quality prompts independent of content conflicts. You can retrieve these prompts by paginating through the CONFIG_QUALITY list.
   * 
   * @example
   * 3
   */
  qualityIssueCount?: number;
  /**
   * @remarks
   * The end time of the read interval for the current round in ISO 8601 format, including the time zone. A single instantaneous snapshot for the entire account is not guaranteed.
   * 
   * @example
   * 2026-11-17T17:02:07+08:00
   */
  readCompletedAt?: string;
  /**
   * @remarks
   * The start time of the read interval for the current round in ISO 8601 format, including the time zone.
   * 
   * @example
   * 2026-11-17T17:00:02+08:00
   */
  readStartedAt?: string;
  /**
   * @remarks
   * The opaque version of the latest successfully published result. It can only match the current result and cannot be used for historical browsing.
   * 
   * @example
   * example-d2
   */
  resultVersion?: string;
  /**
   * @remarks
   * The fixed comparison rule version that generated this successful result.
   * 
   * @example
   * compare-rule-2026-11-01
   */
  ruleVersion?: string;
  /**
   * @remarks
   * The detection scope. The fixed scope for the current phase is CMS/ARMS compared against OBS. sourceSystems and objectTypes are string arrays, and the two scope markers are Boolean values, excluding scheduling.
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

