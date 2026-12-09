// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpgradeEngineVersionRequestPlugins extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to install the plug-in. Valid values:
   * 
   * - true: installs the plug-in.
   * - false: uninstalls the plug-in.
   * 
   * @example
   * true
   */
  enable?: string;
  /**
   * @remarks
   * The file version of the plug-in. For more information, see the response of ListUserPlugin.
   * 
   * @example
   * CAEQaRiBgIDI2tie6hkiIGIwM2I3MjZmNjk3YzR***
   */
  fileVersion?: string;
  /**
   * @remarks
   * The name of the plug-in.
   * 
   * @example
   * dynamic-name
   */
  name?: string;
  /**
   * @remarks
   * The Elasticsearch version corresponding to the plug-in, such as 7.16.2.
   * 
   * @example
   * 7.16.2
   */
  version?: string;
  static names(): { [key: string]: string } {
    return {
      enable: 'enable',
      fileVersion: 'fileVersion',
      name: 'name',
      version: 'version',
    };
  }

  static types(): { [key: string]: any } {
    return {
      enable: 'string',
      fileVersion: 'string',
      name: 'string',
      version: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class UpgradeEngineVersionRequest extends $dara.Model {
  /**
   * @remarks
   * The list of plug-in configurations to be installed or uninstalled during the version upgrade.
   */
  plugins?: UpgradeEngineVersionRequestPlugins[];
  /**
   * @remarks
   * Specifies whether to skip the snapshot backup check. This parameter takes effect only for the current upgrade.
   * 
   * @example
   * true
   */
  skipSnapshotCheck?: boolean;
  /**
   * @remarks
   * The upgrade type. Valid values:
   * 
   * - engineVersion: major engine version upgrade. This is the default value.
   * - aliVersion: kernel version upgrade.
   * 
   * @example
   * engineVersion
   */
  type?: string;
  /**
   * @remarks
   * The version after the upgrade. If type is set to engineVersion, the value is the instance version, such as 6.7. If type is set to aliVersion, the value is the kernel version, such as ali1.2.0.
   * 
   * @example
   * 6.7
   */
  version?: string;
  /**
   * @remarks
   * The client token that is used to ensure the idempotence of the request. You can use the client to generate the value, but you must ensure that it is unique among different requests. The token can contain only ASCII characters and cannot exceed 64 characters in length.
   * 
   * @example
   * 5A2CFF0E-5718-45B5-9D4D-70B3FF****
   */
  clientToken?: string;
  /**
   * @remarks
   * Specifies whether to perform a pre-upgrade check. Valid values:
   * 
   * - true: performs a check.
   * - false: does not perform a check. This is the default value.
   * 
   * >Warning:  A version upgrade check involves the cluster YML file, plug-in configurations, cluster status, indexes, and resources. Perform a pre-upgrade check before the upgrade to avoid upgrade issues.
   * 
   * @example
   * false
   */
  dryRun?: boolean;
  /**
   * @remarks
   * The update strategy. Valid values:
   * 
   * - blue_green: blue-green deployment.
   * - normal: in-place update.
   * - intelligent: intelligent update.
   * 
   * @example
   * blue_green
   */
  updateStrategy?: string;
  static names(): { [key: string]: string } {
    return {
      plugins: 'plugins',
      skipSnapshotCheck: 'skipSnapshotCheck',
      type: 'type',
      version: 'version',
      clientToken: 'clientToken',
      dryRun: 'dryRun',
      updateStrategy: 'updateStrategy',
    };
  }

  static types(): { [key: string]: any } {
    return {
      plugins: { 'type': 'array', 'itemType': UpgradeEngineVersionRequestPlugins },
      skipSnapshotCheck: 'boolean',
      type: 'string',
      version: 'string',
      clientToken: 'string',
      dryRun: 'boolean',
      updateStrategy: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.plugins)) {
      $dara.Model.validateArray(this.plugins);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

