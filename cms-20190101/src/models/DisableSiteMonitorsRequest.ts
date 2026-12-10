// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableSiteMonitorsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform only a dry run. Valid values:
   * - true: The system checks parameters, permissions, resources, quotas, and dependencies without creating or modifying resources, or triggering probing, billing, or notifications. If the check passes, the system returns HTTP 400 and DryRunOperation. If the check fails, the system returns the actual business error.
   * - false: The system performs the actual operation.
   * Default value: false.
   */
  dryRun?: boolean;
  regionId?: string;
  /**
   * @remarks
   * The IDs of the site monitoring tasks. Separate multiple IDs with commas (,).
   * 
   * This parameter is required.
   * 
   * @example
   * 49f7b317-7645-4cc9-94fd-ea42e522****,49f7b317-7645-4cc9-94fd-ea42e522****
   */
  taskIds?: string;
  static names(): { [key: string]: string } {
    return {
      dryRun: 'DryRun',
      regionId: 'RegionId',
      taskIds: 'TaskIds',
    };
  }

  static types(): { [key: string]: any } {
    return {
      dryRun: 'boolean',
      regionId: 'string',
      taskIds: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

