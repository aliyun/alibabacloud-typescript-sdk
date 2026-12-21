// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetEntityPortraitStatusResponseBodyDimensions extends $dara.Model {
  /**
   * @remarks
   * The dimension identifier.
   * 
   * @example
   * infrastructure
   */
  dimension?: string;
  /**
   * @remarks
   * Specifies whether the portrait is stale.
   * 
   * @example
   * false
   */
  isStale?: boolean;
  /**
   * @remarks
   * The time of the last refresh failure. The value is null if there are no failure records.
   * 
   * @example
   * 2026-12-01T06:00:00Z
   * 
   * **if can be null:**
   * true
   */
  lastRefreshFailedAt?: string;
  /**
   * @remarks
   * The time of the last refresh. The value is null if the portrait has not been refreshed.
   * 
   * @example
   * 2026-12-01T06:00:00Z
   * 
   * **if can be null:**
   * true
   */
  lastRefreshedAt?: string;
  static names(): { [key: string]: string } {
    return {
      dimension: 'dimension',
      isStale: 'isStale',
      lastRefreshFailedAt: 'lastRefreshFailedAt',
      lastRefreshedAt: 'lastRefreshedAt',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimension: 'string',
      isStale: 'boolean',
      lastRefreshFailedAt: 'string',
      lastRefreshedAt: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetEntityPortraitStatusResponseBody extends $dara.Model {
  /**
   * @remarks
   * The refresh status of each cognitive dimension.
   * 
   * @example
   * [{"dimension":"infrastructure","isStale":false,"lastRefreshedAt":"2026-12-01T06:00:00Z","lastRefreshFailedAt":null}]
   */
  dimensions?: GetEntityPortraitStatusResponseBodyDimensions[];
  /**
   * @remarks
   * The number of failed operations.
   * 
   * @example
   * 0
   */
  failedOperations?: number;
  /**
   * @remarks
   * Specifies whether a refresh failure alert exists.
   * 
   * @example
   * false
   */
  hasRefreshAlert?: boolean;
  /**
   * @remarks
   * Specifies whether the portrait template is ready.
   * 
   * @example
   * true
   */
  initialized?: boolean;
  /**
   * @remarks
   * The number of portraits with paused refresh.
   * 
   * @example
   * 0
   */
  pausedMentalModels?: number;
  /**
   * @remarks
   * The number of updates pending consolidation.
   * 
   * @example
   * 0
   */
  pendingConsolidation?: number;
  /**
   * @remarks
   * The number of pending operations.
   * 
   * @example
   * 0
   */
  pendingOperations?: number;
  /**
   * @remarks
   * The number of documents.
   * 
   * @example
   * 3
   */
  totalDocuments?: number;
  /**
   * @remarks
   * The number of fact nodes.
   * 
   * @example
   * 12
   */
  totalNodes?: number;
  /**
   * @remarks
   * The workspace.
   * 
   * @example
   * prod-cn-beijing
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      dimensions: 'dimensions',
      failedOperations: 'failedOperations',
      hasRefreshAlert: 'hasRefreshAlert',
      initialized: 'initialized',
      pausedMentalModels: 'pausedMentalModels',
      pendingConsolidation: 'pendingConsolidation',
      pendingOperations: 'pendingOperations',
      totalDocuments: 'totalDocuments',
      totalNodes: 'totalNodes',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dimensions: { 'type': 'array', 'itemType': GetEntityPortraitStatusResponseBodyDimensions },
      failedOperations: 'number',
      hasRefreshAlert: 'boolean',
      initialized: 'boolean',
      pausedMentalModels: 'number',
      pendingConsolidation: 'number',
      pendingOperations: 'number',
      totalDocuments: 'number',
      totalNodes: 'number',
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.dimensions)) {
      $dara.Model.validateArray(this.dimensions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

