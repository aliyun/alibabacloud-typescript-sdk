// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteBackupPlanRequest extends $dara.Model {
  /**
   * @remarks
   * The edition type. Valid values: BASIC and STANDARD. Default value: STANDARD.
   * 
   * @example
   * STANDARD
   */
  edition?: string;
  /**
   * @remarks
   * The ID of the backup plan.
   * 
   * This parameter is required.
   * 
   * @example
   * plan-*********************
   */
  planId?: string;
  /**
   * @remarks
   * Specifies whether to require that no jobs are running.
   * 
   * @example
   * false
   */
  requireNoRunningJobs?: boolean;
  /**
   * @remarks
   * The data source type. Valid values:
   * 
   * - **ECS_FILE**: ECS files.
   * - **OSS**: Alibaba Cloud OSS.
   * - **NAS**: Alibaba Cloud NAS.
   * - **UDM_ECS**: ECS instances.
   * - **OTS**: Alibaba Cloud Tablestore.
   * 
   * @example
   * ECS_FILE
   */
  sourceType?: string;
  /**
   * @remarks
   * The ID of the backup vault. This parameter is required when SourceType is not set to UDM_ECS.
   * 
   * @example
   * v-*********************
   */
  vaultId?: string;
  static names(): { [key: string]: string } {
    return {
      edition: 'Edition',
      planId: 'PlanId',
      requireNoRunningJobs: 'RequireNoRunningJobs',
      sourceType: 'SourceType',
      vaultId: 'VaultId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      edition: 'string',
      planId: 'string',
      requireNoRunningJobs: 'boolean',
      sourceType: 'string',
      vaultId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

