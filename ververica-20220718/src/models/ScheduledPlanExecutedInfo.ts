// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { ScheduledPlanExecutedStatus } from "./ScheduledPlanExecutedStatus";


export class ScheduledPlanExecutedInfo extends $dara.Model {
  /**
   * @remarks
   * The creation time.
   * 
   * @example
   * 1723197248
   */
  createdAt?: string;
  /**
   * @remarks
   * The creator.
   * 
   * @example
   * 27846363877456****
   */
  creator?: string;
  /**
   * @remarks
   * The creator name.
   * 
   * @example
   * ****@streamcompute.onaliyun.com
   */
  creatorName?: string;
  /**
   * @remarks
   * The job ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  deploymentId?: string;
  /**
   * @remarks
   * The execution ID.
   * 
   * @example
   * 0e6d3bab-2277-4ed1-b573-9de6413d****
   */
  jobResourceUpgradingId?: string;
  /**
   * @remarks
   * The modification time.
   * 
   * @example
   * 1723197248
   */
  modifiedAt?: string;
  /**
   * @remarks
   * The modifier.
   * 
   * @example
   * 27846363877456****
   */
  modifier?: string;
  /**
   * @remarks
   * The modifier name.
   * 
   * @example
   * ****@streamcompute.onaliyun.com
   */
  modifierName?: string;
  /**
   * @remarks
   * The execution name.
   * 
   * @example
   * test-scheduled-plan
   */
  name?: string;
  /**
   * @remarks
   * The namespace ID.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
  /**
   * @remarks
   * The execution source.
   * 
   * @example
   * SCHEDULED_PLAN
   */
  origin?: string;
  /**
   * @remarks
   * The job instance ID.
   * 
   * @example
   * f8a2d5d9-9fc5-4273-bfcc-2a3cd354****
   */
  originJobId?: string;
  /**
   * @remarks
   * The job resource change status.
   */
  status?: ScheduledPlanExecutedStatus;
  /**
   * @remarks
   * The workspace ID.
   * 
   * @example
   * edcef******b4f
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      createdAt: 'createdAt',
      creator: 'creator',
      creatorName: 'creatorName',
      deploymentId: 'deploymentId',
      jobResourceUpgradingId: 'jobResourceUpgradingId',
      modifiedAt: 'modifiedAt',
      modifier: 'modifier',
      modifierName: 'modifierName',
      name: 'name',
      namespace: 'namespace',
      origin: 'origin',
      originJobId: 'originJobId',
      status: 'status',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      creator: 'string',
      creatorName: 'string',
      deploymentId: 'string',
      jobResourceUpgradingId: 'string',
      modifiedAt: 'string',
      modifier: 'string',
      modifierName: 'string',
      name: 'string',
      namespace: 'string',
      origin: 'string',
      originJobId: 'string',
      status: ScheduledPlanExecutedStatus,
      workspace: 'string',
    };
  }

  validate() {
    if(this.status && typeof (this.status as any).validate === 'function') {
      (this.status as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

