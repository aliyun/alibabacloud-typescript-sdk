// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DisableSiteMonitorsRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to perform a dry run. Valid values:
   * - true: performs a dry run. The system validates parameters, permissions, resources, quotas, and dependencies. No resources are created or modified, and no probes, billing, or notifications are triggered. If the validation passes, an HTTP 400 error with the DryRunOperation code is returned. If the validation fails, the actual business error is returned.
   * - false: performs the actual operation.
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

