// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AlertTargetConflictScope extends $dara.Model {
  /**
   * @remarks
   * The list of object types, which is fixed to CONTACT, CONTACT_GROUP, ALERT_ROBOT, and WEBHOOK, returned as a string array and excluding on-call schedules.
   */
  objectTypes?: string[];
  /**
   * @remarks
   * The Boolean value that indicates whether a consistent snapshot is guaranteed during detection. For the current phase, an instantaneous snapshot for the entire account is not guaranteed, and the read start and end times are provided separately.
   * 
   * @example
   * true
   */
  snapshotConsistentAcrossDetection?: boolean;
  /**
   * @remarks
   * The list of source systems, which is fixed to CMS and ARMS and returned as a string array.
   */
  sourceSystems?: string[];
  /**
   * @remarks
   * The target system, which is fixed to OBS and represents the reference object for CMS 2.0.
   * 
   * @example
   * OBS
   */
  targetSystem?: string;
  /**
   * @remarks
   * The Boolean value that indicates whether to filter by workspace. For the current phase, this is fixed to the full account scope and is not filtered by workspace.
   * 
   * @example
   * true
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

