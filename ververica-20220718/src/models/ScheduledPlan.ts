// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { PeriodicSchedulingPolicy } from "./PeriodicSchedulingPolicy";


export class ScheduledPlan extends $dara.Model {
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
   * The job instance ID.
   * 
   * @example
   * 00000000-0000-0000-0000-000000000001
   */
  deploymentId?: string;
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
   * The scheduled plan name.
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
   * The scheduled plan source.
   * 
   * @example
   * USER_DEFINED
   */
  origin?: string;
  /**
   * @remarks
   * The periodic scheduling policies.
   */
  periodicSchedulingPolicies?: PeriodicSchedulingPolicy[];
  /**
   * @remarks
   * The scheduled plan ID.
   * 
   * @example
   * f3b4ec1e-85dc-4b1d-9726-1d7f4c37****
   */
  scheduledPlanId?: string;
  /**
   * @remarks
   * The scheduled plan status.
   * 
   * @example
   * FINISHED
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the scheduled plan is updated by a user.
   * 
   * @example
   * true
   */
  updatedByUser?: boolean;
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
      modifiedAt: 'modifiedAt',
      modifier: 'modifier',
      modifierName: 'modifierName',
      name: 'name',
      namespace: 'namespace',
      origin: 'origin',
      periodicSchedulingPolicies: 'periodicSchedulingPolicies',
      scheduledPlanId: 'scheduledPlanId',
      status: 'status',
      updatedByUser: 'updatedByUser',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      createdAt: 'string',
      creator: 'string',
      creatorName: 'string',
      deploymentId: 'string',
      modifiedAt: 'string',
      modifier: 'string',
      modifierName: 'string',
      name: 'string',
      namespace: 'string',
      origin: 'string',
      periodicSchedulingPolicies: { 'type': 'array', 'itemType': PeriodicSchedulingPolicy },
      scheduledPlanId: 'string',
      status: 'string',
      updatedByUser: 'boolean',
      workspace: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.periodicSchedulingPolicies)) {
      $dara.Model.validateArray(this.periodicSchedulingPolicies);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

