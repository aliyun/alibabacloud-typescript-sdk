// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAddonReleaseRequest extends $dara.Model {
  /**
   * @remarks
   * The Addon name. When AddonName is specified, the ReleaseName parameter is ignored, and all AddonReleases belonging to the same Addon are uninstalled in bulk.
   * 
   * @example
   * cs-gpu
   */
  addonName?: string;
  /**
   * @remarks
   * Specifies whether to perform only pre-checks. Default value: false. If set to true, parameter, permission, and resource read checks are performed, but the Release or associated resources are not deleted, no data is written to the business database, and no uninstallation task is delivered. Deletion is not executed even if force is set to true. If this parameter is not specified or is set to false, the normal process is executed.
   * 
   * @example
   * true
   */
  dryRun?: boolean;
  /**
   * @remarks
   * Specifies whether to force delete the addon release. Default value: false.
   * 
   * @example
   * false
   * 
   * @deprecated
   */
  force?: boolean;
  /**
   * @remarks
   * The name of the AddonRelease.
   * 
   * @example
   * test-gpu-integration-name
   */
  releaseName?: string;
  static names(): { [key: string]: string } {
    return {
      addonName: 'addonName',
      dryRun: 'dryRun',
      force: 'force',
      releaseName: 'releaseName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      addonName: 'string',
      dryRun: 'boolean',
      force: 'boolean',
      releaseName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

