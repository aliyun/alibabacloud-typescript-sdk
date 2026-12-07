// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CloseFeedbackIssueRequest extends $dara.Model {
  /**
   * @remarks
   * The reason for closing the feedback issue.
   * 
   * @example
   * Issue resolved
   */
  closeReason?: string;
  /**
   * @remarks
   * The ID of the feedback issue to close.
   * 
   * @example
   * 12345
   */
  issueId?: number;
  static names(): { [key: string]: string } {
    return {
      closeReason: 'CloseReason',
      issueId: 'IssueId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      closeReason: 'string',
      issueId: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

