// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ModifyIntelligentAuditRequest extends $dara.Model {
  /**
   * @remarks
   * The number of days to retain SQL asset details. If this parameter is omitted, the existing configuration is retained. Default value for the first time: 7.
   * 
   * @example
   * 30
   */
  auditRetentionDays?: number;
  /**
   * @remarks
   * The SQL asset switch. Valid values:
   * - **enable**: Enables the SQL asset.
   * - **disable**: Disables the SQL asset.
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
   * Specifies whether to retain the legacy SLS SQL asset delivery. If this parameter is omitted, the existing configuration is retained. Default value for the first time: **true**. Valid values:
   * - **true**: Retains the legacy SLS SQL asset delivery.
   * - **false**: Does not retain the legacy SLS SQL asset delivery.
   * 
   * @example
   * true
   */
  keepOldAudit?: boolean;
  /**
   * @remarks
   * The region ID. You can call the DescribeRegions operation to query the region ID.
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

