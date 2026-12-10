// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictScope extends $dara.Model {
  /**
   * @remarks
   * 固定为 CONTACT、CONTACT_GROUP、ALERT_ROBOT、WEBHOOK，字符串数组，不含排班。
   */
  objectTypes?: string[];
  /**
   * @remarks
   * 布尔值，本期不承诺整户单瞬间快照，读取起止时间仍单独提供。
   */
  snapshotConsistentAcrossDetection?: boolean;
  /**
   * @remarks
   * 固定为 CMS、ARMS，类型为字符串数组。
   */
  sourceSystems?: string[];
  /**
   * @remarks
   * 固定为 OBS，表示 CMS 2.0 对照对象。
   */
  targetSystem?: string;
  /**
   * @remarks
   * 布尔值，本期固定账号完整范围，不按工作空间过滤。
   */
  workspaceFiltered?: boolean;
  static names(): { [key: string]: string } {
    return {
      objectTypes: 'objectTypes',
      snapshotConsistentAcrossDetection: 'snapshotConsistentAcrossDetection',
      sourceSystems: 'sourceSystems',
      targetSystem: 'targetSystem',
      workspaceFiltered: 'workspaceFiltered',
    };
  }

  static types(): { [key: string]: any } {
    return {
      objectTypes: { 'type': 'array', 'itemType': 'string' },
      snapshotConsistentAcrossDetection: 'boolean',
      sourceSystems: { 'type': 'array', 'itemType': 'string' },
      targetSystem: 'string',
      workspaceFiltered: 'boolean',
    };
  }

  validate() {
    if(Array.isArray(this.objectTypes)) {
      $dara.Model.validateArray(this.objectTypes);
    }
    if(Array.isArray(this.sourceSystems)) {
      $dara.Model.validateArray(this.sourceSystems);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

