// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListDetectConfigRelationsResponseBodyDetectConfigRelations extends $dara.Model {
  /**
   * @remarks
   * The time when the association was created. The time follows the ISO 8601 standard and includes a UTC time zone offset. The format is YYYY-MM-DDTHH:mm:ss.SSS+00:00.
   * 
   * @example
   * 2026-04-08T08:53:07.000+00:00
   */
  attachDate?: string;
  /**
   * @remarks
   * The ID of the drift detection configuration.
   * 
   * @example
   * dc-xxxx
   */
  detectConfigId?: string;
  /**
   * @remarks
   * Indicates whether the association is enabled.
   * 
   * @example
   * true
   */
  enabled?: string;
  /**
   * @remarks
   * The ID of the associated target. The value is a stack ID or a task ID.
   * 
   * @example
   * stack-xxxx
   */
  targetId?: string;
  /**
   * @remarks
   * The name of the associated target.
   * 
   * @example
   * stack-name-xxx
   */
  targetName?: string;
  /**
   * @remarks
   * The type of the associated target. Valid values:
   * - Task: orchestration task
   * - Stack: resource stack
   * 
   * @example
   * Stack
   */
  targetType?: string;
  static names(): { [key: string]: string } {
    return {
      attachDate: 'attachDate',
      detectConfigId: 'detectConfigId',
      enabled: 'enabled',
      targetId: 'targetId',
      targetName: 'targetName',
      targetType: 'targetType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      attachDate: 'string',
      detectConfigId: 'string',
      enabled: 'string',
      targetId: 'string',
      targetName: 'string',
      targetType: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ListDetectConfigRelationsResponseBody extends $dara.Model {
  /**
   * @remarks
   * The list of associations.
   */
  detectConfigRelations?: ListDetectConfigRelationsResponseBodyDetectConfigRelations[];
  /**
   * @remarks
   * Id of the request
   * 
   * @example
   * 0D797DC3-FF04-5C21-81EB-XXXXXXXXX
   */
  requestId?: string;
  /**
   * @remarks
   * The total number of records.
   * 
   * @example
   * 5
   */
  totalCount?: number;
  static names(): { [key: string]: string } {
    return {
      detectConfigRelations: 'detectConfigRelations',
      requestId: 'requestId',
      totalCount: 'totalCount',
    };
  }

  static types(): { [key: string]: any } {
    return {
      detectConfigRelations: { 'type': 'array', 'itemType': ListDetectConfigRelationsResponseBodyDetectConfigRelations },
      requestId: 'string',
      totalCount: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.detectConfigRelations)) {
      $dara.Model.validateArray(this.detectConfigRelations);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

