// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class LeadsSubmitFeedbackRequest extends $dara.Model {
  /**
   * @remarks
   * The feedback information. This parameter is required when NoIntentionReason is set to other.
   * 
   * @example
   * Interested. The customer has placed an order
   */
  feedbackInfo?: string;
  /**
   * @remarks
   * The structured feedback JSON.
   * 
   * @example
   * {"wechatcontact":"No","employee_count":"1","OVMaaS":"1","rd_staff_count":"1","OVCloud":"1"}
   */
  feedbackJson?: string;
  /**
   * @remarks
   * The lead ID.
   * 
   * This parameter is required.
   * 
   * @example
   * 12321
   */
  leadsId?: number;
  /**
   * @remarks
   * The target lead status. Valid values: 2: Following up. 3: No interest. 4: Interested.
   * 
   * This parameter is required.
   * 
   * @example
   * 2
   */
  leadsStatus?: number;
  /**
   * @remarks
   * The reason for no interest. This parameter is required when LeadsStatus is set to 3. Valid values:
   * - refuse: The customer explicitly refuses contact.
   * - competitor: The customer already uses a competitor.
   * - closed: The customer\"s business is closed.
   * - unreachable: The customer cannot be reached.
   * - other: Other reasons.
   * 
   * @example
   * efuse
   */
  noIntentionReason?: string;
  static names(): { [key: string]: string } {
    return {
      feedbackInfo: 'FeedbackInfo',
      feedbackJson: 'FeedbackJson',
      leadsId: 'LeadsId',
      leadsStatus: 'LeadsStatus',
      noIntentionReason: 'NoIntentionReason',
    };
  }

  static types(): { [key: string]: any } {
    return {
      feedbackInfo: 'string',
      feedbackJson: 'string',
      leadsId: 'number',
      leadsStatus: 'number',
      noIntentionReason: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

