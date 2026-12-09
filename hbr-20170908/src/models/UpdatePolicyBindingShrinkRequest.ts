// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdatePolicyBindingShrinkRequest extends $dara.Model {
  /**
   * @remarks
   * The advanced options.
   */
  advancedOptionsShrink?: string;
  /**
   * @remarks
   * The data source ID.
   * 
   * This parameter is required.
   * 
   * @example
   * i-bp1************dtv
   */
  dataSourceId?: string;
  /**
   * @remarks
   * Specifies whether the policy is suspended for the data source. Valid values:
   * - true: Suspended.
   * - false: Not suspended.
   * 
   * @example
   * true
   */
  disabled?: boolean;
  /**
   * @remarks
   * The file types to back up. This parameter is available when **SourceType** is set to **ECS_FILE**, **File**, **NAS**, **COMMON_NAS**, **COMMON_FILE_SYSTEM**, or **CPFS**. All files of the specified types are backed up. The value can be up to 255 characters in length.
   * 
   * @example
   * [\"*.doc\",\"*.xltm\"]
   */
  exclude?: string;
  /**
   * @remarks
   * The file types to back up. This parameter is available when **SourceType** is set to **ECS_FILE**, **File**, **NAS**, **COMMON_NAS**, **COMMON_FILE_SYSTEM**, or **CPFS**. All files of the specified types are backed up. The value can be up to 255 characters in length.
   * 
   * @example
   * [\"*.doc\",\"*.xltm\"]
   */
  include?: string;
  /**
   * @remarks
   * The description of the policy binding.
   * 
   * @example
   * po-000************5xx-i-2ze************nw4
   */
  policyBindingDescription?: string;
  /**
   * @remarks
   * The policy ID.
   * 
   * This parameter is required.
   * 
   * @example
   * po-000************ky9
   */
  policyId?: string;
  /**
   * @remarks
   * The source path or object to back up. The meaning varies based on the value of SourceType.
   * - **OSS**: The prefix to back up. If not specified, the entire root directory of the bucket is backed up. Only a single prefix is supported. To back up objects with the data prefix, enter data instead of /data.
   * - **ECS_FILE**: The file directories to back up. If not specified, all directories are backed up. Multiple directories can be specified at the same time. To back up files in the /a and /b directories, enter ["/a", "/b"].
   * - **File**: The file directories to back up. If not specified, all directories are backed up. Multiple directories can be specified at the same time. To back up files in the /a and /b directories, enter ["/a", "/b"].
   * - **COMMON_FILE_SYSTEM**: Required. The backup paths. Multiple paths can be specified at the same time. To back up the /a and /b paths, enter ["/a", "/b"]. To back up the root path, enter ["/"].
   * - **COMMON_NAS**: Required. The backup path. Only a single path is supported. To back up the /a path, enter ["/a"]. To back up the root path, enter ["/"].
   * - **NAS**: Required. The backup path. Only a single path is supported. To back up the /a path, enter /a. To back up the root path, enter /.
   * - **OTS**: The data tables to back up. If not specified, all data tables are backed up. Multiple data tables can be specified at the same time. To back up data table a and data table b, enter ["a", "b"].
   * - **CPFS**: Required. The backup paths. Multiple paths can be specified at the same time. To back up the /a and /b paths, enter ["/a", "/b"]. To back up the root path, enter ["/"].
   * 
   * @example
   * /src
   */
  source?: string;
  /**
   * @remarks
   * The data source type. Valid values:
   * - **UDM_ECS**: ECS instance backup.
   * - **OSS**: OSS backup.
   * - **NAS**: Alibaba Cloud NAS backup.
   * - **COMMON_NAS**: On-premises NAS backup.
   * - **ECS_FILE**: ECS File Backup Standard Edition.
   * - **File**: On-premises file backup.
   * - **COMMON_FILE_SYSTEM**: CPFS agent-based backup.
   * - **OTS**: Tablestore backup.
   * - **CPFS**: CPFS agentless backup.
   * 
   * This parameter is required.
   * 
   * @example
   * UDM_ECS
   */
  sourceType?: string;
  /**
   * @remarks
   * The backup traffic throttling. This parameter is required when **SourceType** is set to **ECS_FILE** or **File**. The format is `{start}{end}{bandwidth}`. Multiple traffic throttling configurations are separated by commas, and the configured time periods cannot overlap.
   * 
   * - **start**: The start hour.
   * - **end**: The end hour.
   * - **bandwidth**: The bandwidth limit. Unit: KB/s.
   * 
   * @example
   * 0:24:5120
   */
  speedLimit?: string;
  static names(): { [key: string]: string } {
    return {
      advancedOptionsShrink: 'AdvancedOptions',
      dataSourceId: 'DataSourceId',
      disabled: 'Disabled',
      exclude: 'Exclude',
      include: 'Include',
      policyBindingDescription: 'PolicyBindingDescription',
      policyId: 'PolicyId',
      source: 'Source',
      sourceType: 'SourceType',
      speedLimit: 'SpeedLimit',
    };
  }

  static types(): { [key: string]: any } {
    return {
      advancedOptionsShrink: 'string',
      dataSourceId: 'string',
      disabled: 'boolean',
      exclude: 'string',
      include: 'string',
      policyBindingDescription: 'string',
      policyId: 'string',
      source: 'string',
      sourceType: 'string',
      speedLimit: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

