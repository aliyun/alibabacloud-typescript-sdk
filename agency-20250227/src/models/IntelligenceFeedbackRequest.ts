// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class IntelligenceFeedbackRequest extends $dara.Model {
  /**
   * @remarks
   * The feedback information. This parameter is required when TargetStatus is set to 3 or 4.
   * 
   * @example
   * Contacted the customer. The customer has placed an order
   */
  feedbackInfo?: string;
  /**
   * @remarks
   * The structured feedback in JSON format.
   * 
   * @example
   * {"wechatcontact":"No","employee_count":"1","OVMaaS":"1","rd_staff_count":"1","OVCloud":"1"}
   */
  feedbackJson?: string;
  /**
   * @remarks
   * The ID of the intelligence group.
   * 
   * This parameter is required.
   * 
   * @example
   * 12331
   */
  groupId?: number;
  /**
   * @remarks
   * The ID of the associated opportunity.
   * 
   * @example
   * 202610121123
   */
  opportunityId?: string;
  /**
   * @remarks
   * The name of the associated opportunity.
   * 
   * @example
   * Cloud migration opportunity
   */
  opportunityName?: string;
  /**
   * @remarks
   * The target status. Valid values: 2: following up, 3: no intention, 4: intention.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  targetStatus?: number;
  static names(): { [key: string]: string } {
    return {
      feedbackInfo: 'FeedbackInfo',
      feedbackJson: 'FeedbackJson',
      groupId: 'GroupId',
      opportunityId: 'OpportunityId',
      opportunityName: 'OpportunityName',
      targetStatus: 'TargetStatus',
    };
  }

  static types(): { [key: string]: any } {
    return {
      feedbackInfo: 'string',
      feedbackJson: 'string',
      groupId: 'number',
      opportunityId: 'string',
      opportunityName: 'string',
      targetStatus: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

