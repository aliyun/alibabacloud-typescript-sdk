// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CleanRoomReview extends $dara.Model {
  /**
   * @remarks
   * The approval comments or rejection reasons provided by the reviewer, up to 1,024 characters in length.
   * 
   * @example
   * SQL aggregation granularity and row limit validation passed
   */
  comment?: string;
  /**
   * @remarks
   * The time when the approval record was submitted. The value is a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1735693200000
   */
  createdAt?: number;
  /**
   * @remarks
   * The approval decision made by the participant. Valid values: APPROVE (approved) and REJECT (rejected).
   * 
   * @example
   * APPROVE
   */
  decision?: string;
  /**
   * @remarks
   * The alias of the participant who submitted the approval record.
   * 
   * @example
   * partner_b
   */
  reviewerAlias?: string;
  /**
   * @remarks
   * The revision number of the analysis corresponding to this approval record.
   * 
   * @example
   * 1
   */
  revision?: number;
  static names(): { [key: string]: string } {
    return {
      comment: 'comment',
      createdAt: 'createdAt',
      decision: 'decision',
      reviewerAlias: 'reviewerAlias',
      revision: 'revision',
    };
  }

  static types(): { [key: string]: any } {
    return {
      comment: 'string',
      createdAt: 'number',
      decision: 'string',
      reviewerAlias: 'string',
      revision: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

