// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ScheduledPlanAppliedInfo extends $dara.Model {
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
   * The expected state.
   * 
   * @example
   * RUNNING
   */
  expectedState?: string;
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
   * The project namespace ID.
   * 
   * @example
   * default-namespace
   */
  namespace?: string;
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
   * The scheduled plan name.
   * 
   * @example
   * test-scheduled-plan
   */
  scheduledPlanName?: string;
  /**
   * @remarks
   * The actual state.
   * 
   * @example
   * WAITING
   */
  statusState?: string;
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
      deploymentId: 'deploymentId',
      expectedState: 'expectedState',
      modifiedAt: 'modifiedAt',
      modifier: 'modifier',
      modifierName: 'modifierName',
      namespace: 'namespace',
      scheduledPlanId: 'scheduledPlanId',
      scheduledPlanName: 'scheduledPlanName',
      statusState: 'statusState',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      deploymentId: 'string',
      expectedState: 'string',
      modifiedAt: 'string',
      modifier: 'string',
      modifierName: 'string',
      namespace: 'string',
      scheduledPlanId: 'string',
      scheduledPlanName: 'string',
      statusState: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

