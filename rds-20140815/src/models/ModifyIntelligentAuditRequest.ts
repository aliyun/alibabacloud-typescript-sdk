// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyIntelligentAuditRequest extends $dara.Model {
  /**
   * @remarks
   * The retention period of SQL analysis logs, in days. When you enable the feature through the API for the first time, the default value is 7 days. When you modify an existing configuration, omitting this parameter retains the original setting.
   * 
   * @example
   * 30
   */
  auditRetentionDays?: number;
  /**
   * @remarks
   * The SQL analysis switch. Valid values:
   * - **enable**: enables SQL analysis.
   * - **disable**: disables SQL analysis.
   * 
   * This parameter is required.
   * 
   * @example
   * enable
   */
  auditSwitch?: string;
  /**
   * @remarks
   * The instance ID.
   * 
   * This parameter is required.
   * 
   * @example
   * rm-uf6wjk5xxxxxxx
   */
  DBInstanceName?: string;
  /**
   * @remarks
   * Specifies whether to retain the legacy Simple Log Service (SLS) audit log delivery. If this parameter is omitted, the existing configuration is retained. Default value for first-time enabling: **true**. Valid values:
   * - **true**: retains the legacy SLS audit log delivery.
   * - **false**: does not retain the legacy SLS audit log delivery.
   * 
   * @example
   * true
   */
  keepOldAudit?: boolean;
  /**
   * @remarks
   * The region ID. You can call DescribeRegions to query the region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  static names(): { [key: string]: string } {
    return {
      auditRetentionDays: 'AuditRetentionDays',
      auditSwitch: 'AuditSwitch',
      DBInstanceName: 'DBInstanceName',
      keepOldAudit: 'KeepOldAudit',
      regionId: 'RegionId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      auditRetentionDays: 'number',
      auditSwitch: 'string',
      DBInstanceName: 'string',
      keepOldAudit: 'boolean',
      regionId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

